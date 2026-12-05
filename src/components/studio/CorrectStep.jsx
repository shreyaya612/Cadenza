import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Button from '../ui/Button.jsx'

const THRESHOLD = 0.7

const QUICK_SYMBOLS = [
  { group: 'Quarter notes', options: ['4c', '4d', '4e', '4f', '4g', '4a', '4b', '4cc', '4dd', '4ee'] },
  { group: 'Half & dotted', options: ['2c', '2d', '2e', '2g', '4.e', '4.g', '2.cc'] },
  { group: 'Eighth notes', options: ['8c', '8d', '8e', '8f', '8g', '8a', '8b', '8cc'] },
  { group: 'Rests & bars', options: ['4r', '2r', '8r', '=1', '=2', '=3', '=4', '=5'] },
]

export function describeKernToken(raw) {
  const tok = String(raw || '').trim()
  if (!tok) return 'Empty token'
  if (tok.startsWith('*clef')) return `Clef (${tok.replace('*clef', '')})`
  if (tok.startsWith('*M')) return `Time signature (${tok.replace('*M', '')})`
  if (tok.startsWith('*')) return `Directive (${tok})`
  if (tok.startsWith('=')) return `Measure barline ${tok.slice(1) || ''}`.trim()

  const m = /^(\d+)(\.*)(r|[a-gA-G]+)([#\-n]*)$/.exec(tok)
  if (!m) return 'Custom symbol'

  const durMap = { 1: 'Whole', 2: 'Half', 4: 'Quarter', 8: 'Eighth', 16: 'Sixteenth', 32: '32nd' }
  const durLabel = durMap[Number(m[1])] || `1/${m[1]}`
  const dotted = m[2] ? 'Dotted ' : ''
  if (m[3] === 'r') return `${dotted}${durLabel} rest`

  const ch = m[3][0]
  const count = m[3].length
  const octave = ch === ch.toLowerCase() ? 3 + count : 4 - count
  const acc = m[4].includes('#') ? '♯' : m[4].includes('-') ? '♭' : m[4].includes('n') ? '♮' : ''
  return `${dotted}${durLabel} · ${ch.toUpperCase()}${acc}${octave}`
}

export function isValidKernToken(raw) {
  const tok = String(raw || '').trim()
  if (!tok) return false
  if (tok.startsWith('*') || tok.startsWith('=')) return tok.length > 1
  return /^(\d+)(\.*)(r|[a-gA-G]+)([#\-n]*)$/.test(tok)
}

export default function CorrectStep({ original, initial, confidences, previewUrl, onBack, onNext }) {
  const [tokens, setTokens] = useState(initial || original)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [zoomPreview, setZoomPreview] = useState(false)
  const [validationMsg, setValidationMsg] = useState(null)

  const flaggedIndices = useMemo(
    () => original.map((_, i) => i).filter((i) => (confidences[i] ?? 1) < THRESHOLD),
    [original, confidences]
  )

  const editedCount = useMemo(
    () => tokens.filter((t, i) => t !== original[i]).length,
    [tokens, original]
  )

  const invalidIndices = useMemo(
    () => tokens.map((t, i) => (!isValidKernToken(t) ? i : -1)).filter((i) => i >= 0),
    [tokens]
  )

  const setAt = (i, value) => {
    setValidationMsg(null)
    setTokens((prev) => prev.map((t, j) => (j === i ? value : t)))
  }

  const handleContinue = () => {
    if (invalidIndices.length > 0) {
      setValidationMsg(
        `Token #${invalidIndices[0]} ("${tokens[invalidIndices[0]]}") is not valid notation. Enter a valid **kern symbol (e.g., 4e, 8g#, 4r, =2).`
      )
      setSelectedIndex(invalidIndices[0])
      return
    }
    onNext(tokens.map((t) => t.trim()))
  }

  const reviewIndices = useMemo(() => {
    const set = new Set(flaggedIndices)
    if (selectedIndex !== null && !set.has(selectedIndex)) set.add(selectedIndex)
    return Array.from(set).sort((a, b) => a - b)
  }, [flaggedIndices, selectedIndex])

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
          <span className="eyebrow eyebrow-sienna">Step 02 / Notation Review</span>
          <h2>Review &amp; correct predictions</h2>
          <p className="hint">
            {flaggedIndices.length > 0
              ? `${flaggedIndices.length} uncertain symbol${flaggedIndices.length > 1 ? 's' : ''} fell below ${Math.round(THRESHOLD * 100)}% confidence. Confirm or adjust them before MIDI conversion.`
              : 'All symbols were recognised with high confidence. Click any token to inspect or refine it.'}
          </p>
        </div>

        <div className="review-stats">
          <div className="rstat">
            <span>Symbols</span>
            <b>{tokens.length}</b>
          </div>
          <div className="rstat is-flagged">
            <span>Flagged</span>
            <b>{flaggedIndices.length}</b>
          </div>
          <div className="rstat is-edited">
            <span>Edited</span>
            <b>{editedCount}</b>
          </div>
        </div>
      </div>

      {validationMsg && (
        <div className="error-banner" role="alert">
          <span>{validationMsg}</span>
          <button type="button" className="link-btn" onClick={() => setValidationMsg(null)}>
            Dismiss
          </button>
        </div>
      )}

      <div className="correct-workspace">
        {previewUrl && (
          <aside className="score-reference-panel">
            <div className="ref-panel-head">
              <span>Score Reference</span>
              <button
                type="button"
                className="link-btn"
                onClick={() => setZoomPreview((z) => !z)}
              >
                {zoomPreview ? 'Fit view' : 'Zoom in'}
              </button>
            </div>
            <div className={'mini-preview' + (zoomPreview ? ' is-zoomed' : '')}>
              <img src={previewUrl} alt="Uploaded sheet music reference" />
            </div>
            <div className="token-legend">
              <span><i className="dot-ok" /> Confident</span>
              <span><i className="dot-low" /> Flagged (&lt;70%)</span>
              <span><i className="dot-fix" /> Corrected</span>
            </div>
          </aside>
        )}

        <div className="token-workspace">
          <div className="token-section-head">
            <span>Recognised Notation Sequence</span>
            <small>Click any chip to inspect or edit</small>
          </div>

          <div className="token-list" role="list">
            {tokens.map((t, i) => {
              const conf = confidences[i] ?? 1
              const low = conf < THRESHOLD
              const isEdited = t !== original[i]
              const isInvalid = !isValidKernToken(t)
              const isSelected = selectedIndex === i
              return (
                <button
                  type="button"
                  key={i}
                  onClick={() => setSelectedIndex(i)}
                  className={
                    'token-chip' +
                    (low && !isEdited ? ' low-confidence' : '') +
                    (isEdited ? ' edited' : '') +
                    (isInvalid ? ' invalid' : '') +
                    (isSelected ? ' selected' : '')
                  }
                  title={`#${i}: ${describeKernToken(t)} (${Math.round(conf * 100)}% confidence)`}
                >
                  <span className="chip-tok">{t || '∅'}</span>
                  <span className="chip-conf">{Math.round(conf * 100)}%</span>
                </button>
              )
            })}
          </div>

          {reviewIndices.length > 0 && (
            <div className="review-list">
              <div className="review-title">
                <span>Flagged &amp; Selected Tokens</span>
                <small>Original predictions remain preserved alongside your edits</small>
              </div>

              {reviewIndices.map((i, k) => {
                const conf = confidences[i] ?? 1
                const isFlagged = conf < THRESHOLD
                const isEdited = tokens[i] !== original[i]
                const isInvalid = !isValidKernToken(tokens[i])
                return (
                  <motion.div
                    key={i}
                    className={
                      'review-row' +
                      (isEdited ? ' is-edited' : '') +
                      (isInvalid ? ' is-invalid' : '')
                    }
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: Math.min(k * 0.05, 0.25) }}
                  >
                    <div className="review-meta-col">
                      <span className="review-index">#{i}</span>
                      <span className={'review-status-tag ' + (isEdited ? 'fixed' : isFlagged ? 'flagged' : 'ok')}>
                        {isEdited ? 'Corrected' : isFlagged ? 'Flagged' : 'Selected'}
                      </span>
                    </div>

                    <div className="review-conf">
                      <div className="review-conf-top">
                        <strong>{describeKernToken(tokens[i])}</strong>
                        <span>{Math.round(conf * 100)}% confidence</span>
                      </div>
                      <div className="conf-meter" aria-hidden="true">
                        <span style={{ width: `${Math.round(conf * 100)}%` }} />
                      </div>
                      <small className="original-pred">
                        Original prediction: <code>{original[i]}</code>
                      </small>
                    </div>

                    <div className="review-controls">
                      <select
                        className="token-select"
                        aria-label={`Choose musical symbol for token ${i}`}
                        value=""
                        onChange={(e) => {
                          if (e.target.value) setAt(i, e.target.value)
                        }}
                      >
                        <option value="">Quick pick…</option>
                        {QUICK_SYMBOLS.map((grp) => (
                          <optgroup key={grp.group} label={grp.group}>
                            {grp.options.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt} ({describeKernToken(opt)})
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>

                      <input
                        className="token-edit-input"
                        value={tokens[i]}
                        onChange={(e) => setAt(i, e.target.value)}
                        spellCheck={false}
                        aria-label={`Edit token ${i}`}
                      />

                      <button
                        type="button"
                        className="link-btn"
                        onClick={() => setAt(i, original[i])}
                        disabled={!isEdited}
                      >
                        Reset
                      </button>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <div className="studio-actions">
        <Button variant="ghost" onClick={onBack}>
          ← Back to Upload
        </Button>
        <Button onClick={handleContinue} size="lg">
          {editedCount > 0
            ? `Apply ${editedCount} Correction${editedCount > 1 ? 's' : ''} & Render Audio →`
            : 'Convert & Render Audio →'}
        </Button>
      </div>
    </motion.div>
  )
}
