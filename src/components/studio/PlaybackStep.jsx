import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Button from '../ui/Button.jsx'
import Waveform from '../ui/Waveform.jsx'
import useAudioPlayer from '../../hooks/useAudioPlayer.js'

const fmt = (s) => {
  const safe = Number.isFinite(s) && s >= 0 ? s : 0
  return `${Math.floor(safe / 60)}:${String(Math.floor(safe % 60)).padStart(2, '0')}`
}

const TEMPO_PRESETS = [75, 100, 125]

export default function PlaybackStep({
  wavUrl,
  settings,
  rendering,
  soundfontLabel = 'Salamander Grand Piano',
  onRender,
  onBack,
  onNext,
}) {
  const [tempo, setTempo] = useState(settings.tempo)
  const [transpose, setTranspose] = useState(settings.transpose)

  const {
    playing,
    loading,
    error,
    time,
    duration,
    volume,
    muted,
    toggle,
    seek,
    setVolume,
    toggleMute,
    analyserRef,
  } = useAudioPlayer(wavUrl)

  useEffect(() => {
    setTempo(settings.tempo)
    setTranspose(settings.transpose)
  }, [settings.tempo, settings.transpose])

  // Apply tempo / transpose updates through the Stage 2 / Stage 3 pipeline shortly after slider changes.
  useEffect(() => {
    if (tempo === settings.tempo && transpose === settings.transpose) return undefined
    const id = setTimeout(() => onRender({ tempo, transpose }), 450)
    return () => clearTimeout(id)
  }, [tempo, transpose, settings.tempo, settings.transpose, onRender])

  const pending = rendering || tempo !== settings.tempo || transpose !== settings.transpose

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
          <span className="eyebrow eyebrow-sienna">Step 03 / Performance Studio</span>
          <h2>Listen &amp; shape your performance</h2>
          <p className="hint">
            Adjust tempo or transpose key below — Cadenza re-generates the underlying MIDI
            and piano audio automatically.
          </p>
        </div>

        <div className="playback-meta-pills">
          <span className="meta-pill">{soundfontLabel}</span>
          <span className="meta-pill">
            {tempo}% · {transpose > 0 ? `+${transpose}` : transpose} st
          </span>
        </div>
      </div>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
        </div>
      )}

      <div className={'player' + (playing ? ' is-playing' : '')}>
        <div className="player-status-row">
          <span className="player-state-dot" aria-hidden="true" />
          <span className="player-state-text">
            {pending
              ? 'Re-rendering audio with updated musical parameters…'
              : loading
              ? 'Loading piano audio…'
              : playing
              ? 'Playing rendered piano performance'
              : 'Ready to play'}
          </span>
          {pending && <span className="render-chip">Updating audio…</span>}
        </div>

        <Waveform analyserRef={analyserRef} playing={playing} height={164} resetKey={wavUrl} />

        <div className="player-bar">
          <motion.button
            type="button"
            className="play-button"
            onClick={toggle}
            whileTap={{ scale: 0.94 }}
            aria-label={playing ? 'Pause playback' : 'Play generated music'}
            disabled={!wavUrl || loading}
          >
            {playing ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="5" y="4" width="5" height="16" rx="1.5" />
                <rect x="14" y="4" width="5" height="16" rx="1.5" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" />
              </svg>
            )}
          </motion.button>

          <span className="time" aria-label="Current playback time">
            {fmt(time)}
          </span>

          <input
            className="seek"
            type="range"
            aria-label="Seek playback position"
            min={0}
            max={duration || 1}
            step={0.01}
            value={Math.min(time, duration || 1)}
            disabled={!wavUrl || !duration}
            onChange={(e) => seek(Number(e.target.value))}
            style={{ '--pct': `${duration ? (time / duration) * 100 : 0}%` }}
          />

          <span className="time" aria-label="Total audio duration">
            {fmt(duration)}
          </span>

          <div className="volume-group">
            <button
              type="button"
              className="mute-btn"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              title={muted ? 'Unmute' : 'Mute'}
            >
              {muted || volume === 0 ? '🔇' : volume < 0.5 ? '🔉' : '🔊'}
            </button>
            <input
              className="volume-slider"
              type="range"
              aria-label="Audio volume"
              min={0}
              max={1}
              step={0.02}
              value={muted ? 0 : volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              style={{ '--pct': `${(muted ? 0 : volume) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="controls-grid">
        <div className="control-card">
          <div className="control-top">
            <label htmlFor="tempo-slider">
              <span>Tempo Scaling</span>
              <small>Scales MIDI timing &amp; re-renders audio</small>
            </label>
            <strong className="control-readout">{tempo}%</strong>
          </div>

          <input
            id="tempo-slider"
            type="range"
            min={50}
            max={150}
            step={1}
            value={tempo}
            onChange={(e) => setTempo(Number(e.target.value))}
            style={{ '--pct': `${tempo - 50}%` }}
          />

          <div className="control-footer">
            <div className="preset-row">
              {TEMPO_PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={'preset-pill' + (tempo === p ? ' active' : '')}
                  onClick={() => setTempo(p)}
                >
                  {p}%
                </button>
              ))}
            </div>
            <button
              type="button"
              className="link-btn"
              disabled={tempo === 100}
              onClick={() => setTempo(100)}
            >
              Reset
            </button>
          </div>
        </div>

        <div className="control-card">
          <div className="control-top">
            <label htmlFor="transpose-slider">
              <span>Key Transposition</span>
              <small>Shifts MusicXML &amp; MIDI pitch (-12 to +12)</small>
            </label>
            <strong className="control-readout">
              {transpose > 0 ? `+${transpose}` : transpose} st
            </strong>
          </div>

          <input
            id="transpose-slider"
            type="range"
            min={-12}
            max={12}
            step={1}
            value={transpose}
            onChange={(e) => setTranspose(Number(e.target.value))}
            style={{ '--pct': `${((transpose + 12) / 24) * 100}%` }}
          />

          <div className="control-footer">
            <div className="preset-row">
              <button
                type="button"
                className="preset-pill"
                disabled={transpose <= -12}
                onClick={() => setTranspose((v) => Math.max(-12, v - 1))}
                aria-label="Transpose down 1 semitone"
              >
                -1 st
              </button>
              <button
                type="button"
                className="preset-pill"
                disabled={transpose >= 12}
                onClick={() => setTranspose((v) => Math.min(12, v + 1))}
                aria-label="Transpose up 1 semitone"
              >
                +1 st
              </button>
            </div>
            <button
              type="button"
              className="link-btn"
              disabled={transpose === 0}
              onClick={() => setTranspose(0)}
            >
              Reset to 0
            </button>
          </div>
        </div>
      </div>

      <div className="studio-actions">
        <Button variant="ghost" onClick={onBack}>
          ← Back to Review
        </Button>
        <Button onClick={onNext} disabled={pending} size="lg">
          Continue to Export →
        </Button>
      </div>
    </motion.div>
  )
}
