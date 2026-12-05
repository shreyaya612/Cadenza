import { useState, useRef, useCallback, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { instruments, DEFAULT_INSTRUMENT } from '../config/instruments.js'
import { predict, convert, synthesize } from '../api/index.js'
import StepTracker from '../components/studio/StepTracker.jsx'
import UploadStep from '../components/studio/UploadStep.jsx'
import CorrectStep from '../components/studio/CorrectStep.jsx'
import PlaybackStep from '../components/studio/PlaybackStep.jsx'
import ExportStep from '../components/studio/ExportStep.jsx'
import Loader from '../components/ui/Loader.jsx'

const instrument = instruments[DEFAULT_INSTRUMENT]
const DEFAULTS = { tempo: 100, transpose: 0 }
const RENDER_STAGES = [
  'Preparing musical representation',
  'Generating MIDI & audio',
  'Preparing downloads',
]
const SESSION_KEY = 'cadenza_last_session'

export default function Studio() {
  const location = useLocation()
  const initialSampleId = location.state?.sampleId || null
  const [step, setStep] = useState(0)
  const [busy, setBusy] = useState(null)
  const [predictStage, setPredictStage] = useState(0)
  const [renderStage, setRenderStage] = useState(0)
  const [error, setError] = useState(null)

  const [fileName, setFileName] = useState('')
  const [previewUrl, setPreviewUrl] = useState(null)
  const [recognition, setRecognition] = useState(null)
  const [tokens, setTokens] = useState(null)
  const [render, setRender] = useState(null)
  const [settings, setSettings] = useState(DEFAULTS)
  const [rendering, setRendering] = useState(false)

  const jobRef = useRef(0)
  const lastConvRef = useRef({ transpose: null, tokensRef: null, conv: null })

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  const saveSessionSummary = useCallback((meta) => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(meta))
    } catch {
      // Ignore storage quota restrictions
    }
  }, [])

  // Stage 2 (convert with transpose) + Stage 3 (synthesize with tempo).
  // Re-uses existing unscaled MIDI when only tempo changed so repeated tempo changes never drift.
  const buildAudio = useCallback(async (toks, confs, nextSettings, stageCb) => {
    let conv = lastConvRef.current.conv
    const needConvert =
      !conv ||
      lastConvRef.current.transpose !== nextSettings.transpose ||
      lastConvRef.current.tokensRef !== toks

    if (needConvert) {
      stageCb?.(0)
      conv = await convert(toks, confs, { transpose: nextSettings.transpose })
      lastConvRef.current = { transpose: nextSettings.transpose, tokensRef: toks, conv }
    }

    stageCb?.(1)
    const syn = await synthesize(conv.midi_url, { tempo: nextSettings.tempo })
    stageCb?.(2)
    return { ...conv, wav_url: syn.wav_url }
  }, [])

  const handleUpload = async (file) => {
    setError(null)
    setBusy('Reading the score…')
    setPredictStage(0)
    const t1 = setTimeout(() => setPredictStage(1), 350)
    const t2 = setTimeout(() => setPredictStage(2), 850)

    try {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
      const nextPreview = URL.createObjectURL(file)
      setPreviewUrl(nextPreview)
      setFileName(file.name)

      const res = await predict(file)
      if (!res || !Array.isArray(res.kern_tokens) || !Array.isArray(res.confidence_scores)) {
        throw new Error('Prediction response was incomplete.')
      }
      setRecognition(res)
      setTokens(res.kern_tokens)
      lastConvRef.current = { transpose: null, tokensRef: null, conv: null }
      setStep(1)
    } catch (e) {
      setError(e.message || 'Recognition failed. Please check your image or backend connection.')
    } finally {
      clearTimeout(t1)
      clearTimeout(t2)
      setBusy(null)
    }
  }

  const handleCorrected = async (fixed) => {
    setError(null)
    setBusy('Converting notation & synthesising piano audio…')
    setRenderStage(0)
    try {
      setTokens(fixed)
      setSettings(DEFAULTS)
      const out = await buildAudio(fixed, recognition.confidence_scores, DEFAULTS, setRenderStage)
      setRender(out)
      setStep(2)

      const flaggedCount = (recognition.confidence_scores || []).filter((c) => c < 0.7).length
      const editedCount = fixed.filter((t, i) => t !== recognition.kern_tokens[i]).length
      saveSessionSummary({
        fileName,
        tokenCount: fixed.length,
        flaggedCount,
        editedCount,
        tempo: DEFAULTS.tempo,
        transpose: DEFAULTS.transpose,
      })
    } catch (e) {
      setError(e.message || 'Conversion or synthesis failed.')
    } finally {
      setBusy(null)
    }
  }

  const handleRerender = useCallback(
    async (next) => {
      if (!tokens || !recognition) return
      const id = ++jobRef.current
      setRendering(true)
      setError(null)
      try {
        const out = await buildAudio(tokens, recognition.confidence_scores, next)
        if (id === jobRef.current) {
          setRender(out)
          setSettings(next)
          const flaggedCount = (recognition.confidence_scores || []).filter((c) => c < 0.7).length
          const editedCount = tokens.filter((t, i) => t !== recognition.kern_tokens[i]).length
          saveSessionSummary({
            fileName,
            tokenCount: tokens.length,
            flaggedCount,
            editedCount,
            tempo: next.tempo,
            transpose: next.transpose,
          })
        }
      } catch (e) {
        if (id === jobRef.current) {
          setError(e.message || 'Failed to update audio settings.')
        }
      } finally {
        if (id === jobRef.current) setRendering(false)
      }
    },
    [tokens, recognition, buildAudio, fileName, saveSessionSummary]
  )

  const restart = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setStep(0)
    setFileName('')
    setRecognition(null)
    setTokens(null)
    setRender(null)
    setPreviewUrl(null)
    setSettings(DEFAULTS)
    setError(null)
    lastConvRef.current = { transpose: null, tokensRef: null, conv: null }
  }

  const showStepLoader = Boolean(busy && step !== 0)
  const editedCount =
    tokens && recognition ? tokens.filter((t, i) => t !== recognition.kern_tokens[i]).length : 0

  return (
    <motion.div
      className="page studio-page"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
    >
      <section className="studio-banner">
        <div className="container">
          <div className="studio-banner-copy">
            <span className="eyebrow eyebrow-coral">Cadenza Workspace</span>
            <h1>Piano Score Studio</h1>
          </div>
          <StepTracker
            currentStep={step}
            onNavigate={(target) => setStep(target)}
            disabled={Boolean(busy || rendering)}
          />
        </div>
      </section>

      <div className="container studio-container">
        <div className="studio-panel">
          {error && (
            <div className="error-banner" role="alert">
              <span>{error}</span>
              <button type="button" className="link-btn" onClick={() => setError(null)}>
                Dismiss
              </button>
            </div>
          )}

          {showStepLoader ? (
            <Loader label={busy} stages={RENDER_STAGES} currentStage={renderStage} />
          ) : (
            <AnimatePresence mode="wait">
              {step === 0 && (
                <UploadStep
                  key="upload"
                  instrument={instrument}
                  busy={Boolean(busy)}
                  progressStage={predictStage}
                  initialSampleId={initialSampleId}
                  onNext={handleUpload}
                />
              )}

              {step === 1 && recognition && (
                <CorrectStep
                  key="correct"
                  original={recognition.kern_tokens}
                  initial={tokens}
                  confidences={recognition.confidence_scores}
                  previewUrl={previewUrl}
                  onBack={() => setStep(0)}
                  onNext={handleCorrected}
                />
              )}

              {step === 2 && render && (
                <PlaybackStep
                  key="playback"
                  wavUrl={render.wav_url}
                  settings={settings}
                  rendering={rendering}
                  soundfontLabel={instrument.soundfontLabel}
                  onRender={handleRerender}
                  onBack={() => setStep(1)}
                  onNext={() => setStep(3)}
                />
              )}

              {step === 3 && render && (
                <ExportStep
                  key="export"
                  render={render}
                  settings={settings}
                  fileName={fileName}
                  summary={{
                    tokenCount: tokens?.length ?? 0,
                    editedCount,
                  }}
                  onBack={() => setStep(2)}
                  onRestart={restart}
                />
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </motion.div>
  )
}
