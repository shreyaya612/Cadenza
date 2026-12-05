import { useState, useRef, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import Button from '../ui/Button.jsx'
import Loader from '../ui/Loader.jsx'
import { EXPLORE_SCORES, renderSampleFile } from '../../config/exploreCatalog.js'

const MAX_SIZE_BYTES = 15 * 1024 * 1024
const ACCEPTED_EXT = /\.(png|jpe?g)$/i

const QUICK_SAMPLES = [
  EXPLORE_SCORES[0],
  EXPLORE_SCORES[2],
  EXPLORE_SCORES[4],
].filter(Boolean)

const PREDICT_STAGES = [
  'Uploading image',
  'Analysing sheet music',
  'Recognising notes',
]

function formatBytes(bytes) {
  if (!bytes) return '0 KB'
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export default function UploadStep({
  instrument,
  busy,
  progressStage = 0,
  initialSampleId = null,
  onNext,
}) {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [dimensions, setDimensions] = useState(null)
  const [drag, setDrag] = useState(false)
  const [validationError, setValidationError] = useState(null)
  const [selectedSampleTitle, setSelectedSampleTitle] = useState(null)
  const inputRef = useRef(null)
  const consumedInitialRef = useRef(null)

  useEffect(() => {
    if (!file) {
      setPreview(null)
      setDimensions(null)
      return undefined
    }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const validateAndSet = useCallback(
    (candidate, sampleTitle = null) => {
      setValidationError(null)
      if (!candidate) return

      const validMime = instrument.acceptedFileTypes.includes(candidate.type)
      const validExt = ACCEPTED_EXT.test(candidate.name || '')
      if (!validMime && !validExt) {
        setValidationError(
          'Unsupported file format. Please choose a PNG or JPG/JPEG sheet music image.'
        )
        return
      }
      if (candidate.size === 0) {
        setValidationError('The selected file appears to be empty.')
        return
      }
      if (candidate.size > MAX_SIZE_BYTES) {
        setValidationError(
          `File is too large (${formatBytes(candidate.size)}). Maximum supported size is 15 MB.`
        )
        return
      }

      const probeUrl = URL.createObjectURL(candidate)
      const img = new Image()
      img.onload = () => {
        setDimensions({ width: img.naturalWidth, height: img.naturalHeight })
        URL.revokeObjectURL(probeUrl)
        setSelectedSampleTitle(sampleTitle)
        setFile(candidate)
      }
      img.onerror = () => {
        URL.revokeObjectURL(probeUrl)
        setValidationError(
          'This file could not be decoded as a valid image. Please try another PNG or JPG.'
        )
      }
      img.src = probeUrl
    },
    [instrument.acceptedFileTypes]
  )

  const useSample = useCallback(
    async (sample) => {
      if (!sample) return
      const generatedFile = await renderSampleFile(sample)
      validateAndSet(generatedFile, sample.title)
    },
    [validateAndSet]
  )

  useEffect(() => {
    if (!initialSampleId || consumedInitialRef.current === initialSampleId) return
    const match = EXPLORE_SCORES.find((s) => s.id === initialSampleId)
    if (match) {
      consumedInitialRef.current = initialSampleId
      useSample(match)
    }
  }, [initialSampleId, useSample])

  const clearFile = () => {
    setFile(null)
    setSelectedSampleTitle(null)
    setValidationError(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <motion.div
      className="studio-step"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="step-header">
        <div>
          <span className="eyebrow eyebrow-sienna">Step 01 / Score Input</span>
          <h2>Upload piano sheet music</h2>
          <p className="hint">
            {selectedSampleTitle
              ? `Loaded "${selectedSampleTitle}" from Explore Music. Click Recognise Score to begin, or replace with your own image.`
              : `${instrument.uploadHint} Supported formats: PNG and JPG/JPEG up to 15 MB.`}
          </p>
        </div>
      </div>

      {validationError && (
        <div className="error-banner" role="alert">
          <span>{validationError}</span>
          <button type="button" className="link-btn" onClick={() => setValidationError(null)}>
            Dismiss
          </button>
        </div>
      )}

      {busy ? (
        <div className="upload-processing-wrap">
          {preview && (
            <div className="preview scanning">
              <img src={preview} alt="Sheet music currently being analysed" />
              <span className="scan-line" aria-hidden="true" />
            </div>
          )}
          <Loader
            label="Processing your sheet music…"
            stages={PREDICT_STAGES}
            currentStage={progressStage}
          />
        </div>
      ) : !preview ? (
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload piano sheet music image. Drag and drop or press Enter to browse files."
          className={'dropzone' + (drag ? ' drag-active' : '')}
          onDragOver={(e) => {
            e.preventDefault()
            setDrag(true)
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDrag(false)
            validateAndSet(e.dataTransfer.files?.[0])
          }}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              inputRef.current?.click()
            }
          }}
        >
          <div className="dropzone-emblem" aria-hidden="true">
            𝄞
          </div>
          <strong>Drop your sheet music image here</strong>
          <p>or click to browse from your device (PNG, JPG, JPEG · max 15 MB)</p>
          <span className="dropzone-browse-pill">Choose File</span>
          <input
            ref={inputRef}
            type="file"
            accept=".png,.jpg,.jpeg,image/png,image/jpeg"
            hidden
            onChange={(e) => validateAndSet(e.target.files?.[0])}
          />
        </div>
      ) : (
        <motion.div
          className="preview"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <img src={preview} alt="Uploaded sheet music preview" />
          <div className="preview-meta">
            <div className="preview-file-info">
              <strong>{file.name}</strong>
              <span>
                {formatBytes(file.size)}
                {dimensions ? ` · ${dimensions.width} × ${dimensions.height}px` : ''}
              </span>
            </div>
            <div className="preview-file-actions">
              <button
                type="button"
                className="link-btn"
                onClick={() => inputRef.current?.click()}
              >
                Replace
              </button>
              <button type="button" className="link-btn link-btn-danger" onClick={clearFile}>
                Remove
              </button>
              <input
                ref={inputRef}
                type="file"
                accept=".png,.jpg,.jpeg,image/png,image/jpeg"
                hidden
                onChange={(e) => validateAndSet(e.target.files?.[0])}
              />
            </div>
          </div>
        </motion.div>
      )}

      {!busy && (
        <div className="upload-footer">
          <div className="sample-picker">
            <span className="sample-label">Try a curated score:</span>
            <div className="sample-pills">
              {QUICK_SAMPLES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="sample-pill"
                  onClick={() => useSample(s)}
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>

          <Button disabled={!file || busy} onClick={() => onNext(file)} size="lg">
            Recognise Score →
          </Button>
        </div>
      )}
    </motion.div>
  )
}
