import { useState } from 'react'
import { motion } from 'framer-motion'
import TicketCard from '../ui/TicketCard.jsx'
import Button from '../ui/Button.jsx'

export default function ExportStep({
  render,
  settings,
  fileName = 'cadenza-score',
  summary,
  onBack,
  onRestart,
}) {
  const [downloadError, setDownloadError] = useState(null)

  const stem =
    fileName
      .replace(/\.[^/.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'cadenza-score'

  const transposeTag =
    settings.transpose > 0
      ? `plus${settings.transpose}`
      : settings.transpose < 0
      ? `minus${Math.abs(settings.transpose)}`
      : 't0'

  const base = `${stem}-${settings.tempo}pct-${transposeTag}`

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
          <span className="eyebrow eyebrow-sienna">Step 04 / Ready to Download</span>
          <h2>Export your musical files</h2>
          <p className="hint">
            Rendered at <strong>{settings.tempo}% tempo</strong> and{' '}
            <strong>
              {settings.transpose > 0 ? `+${settings.transpose}` : settings.transpose} semitones
            </strong>
            {summary
              ? ` · ${summary.tokenCount} symbols (${summary.editedCount} corrected)`
              : ''}
            .
          </p>
        </div>
      </div>

      {downloadError && (
        <div className="error-banner" role="alert">
          <span>{downloadError}</span>
          <button type="button" className="link-btn" onClick={() => setDownloadError(null)}>
            Dismiss
          </button>
        </div>
      )}

      <div className="ticket-grid">
        <TicketCard
          format="MIDI"
          mimeType="audio/midi"
          description="Editable notes, key & timing"
          href={render.midi_url}
          filename={`${base}.mid`}
          delay={0}
          onError={setDownloadError}
        />
        <TicketCard
          format="WAV"
          mimeType="audio/wav"
          description="Rendered piano performance"
          href={render.wav_url}
          filename={`${base}.wav`}
          delay={0.08}
          onError={setDownloadError}
        />
        <TicketCard
          format="MusicXML"
          mimeType="application/vnd.recordare.musicxml+xml"
          description="Corrected digital notation"
          href={render.musicxml_url}
          filename={`${base}.musicxml`}
          delay={0.16}
          onError={setDownloadError}
        />
      </div>

      <div className="studio-actions">
        <Button variant="ghost" onClick={onBack}>
          ← Back to Studio Player
        </Button>
        <Button onClick={onRestart} size="lg">
          Process Another Score
        </Button>
      </div>
    </motion.div>
  )
}
