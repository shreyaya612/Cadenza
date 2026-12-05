import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  EXPLORE_CATEGORIES,
  EXPLORE_SCORES,
  drawScoreCanvas,
} from '../config/exploreCatalog.js'
import { parseKern, renderWavBlob } from '../api/mockApi.js'
import Button from '../components/ui/Button.jsx'

const ease = [0.16, 1, 0.3, 1]
const CAN_SYNTHESIZE_PREVIEW = import.meta.env.VITE_USE_MOCK !== 'false'

export default function Explore() {
  const navigate = useNavigate()
  const [category, setCategory] = useState('All')
  const [playingId, setPlayingId] = useState(null)
  const [progress, setProgress] = useState(0)
  const [previewError, setPreviewError] = useState(null)

  const audioRef = useRef(null)
  const blobCacheRef = useRef(new Map())

  const previewUrls = useMemo(() => {
    const map = {}
    EXPLORE_SCORES.forEach((sample) => {
      try {
        map[sample.id] = drawScoreCanvas(sample, 720, 220).toDataURL('image/png')
      } catch {
        map[sample.id] = null
      }
    })
    return map
  }, [])

  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'auto'
    audioRef.current = audio

    const onTime = () => {
      if (audio.duration) setProgress(audio.currentTime / audio.duration)
    }
    const onEnd = () => {
      setPlayingId(null)
      setProgress(0)
    }
    const onErr = () => {
      setPlayingId(null)
      setProgress(0)
      setPreviewError('Audio preview could not be played in this browser.')
    }

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('ended', onEnd)
    audio.addEventListener('error', onErr)

    const cache = blobCacheRef.current
    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('ended', onEnd)
      audio.removeEventListener('error', onErr)
      audio.src = ''
      cache.forEach((url) => URL.revokeObjectURL(url))
      cache.clear()
    }
  }, [])

  const filteredScores = useMemo(
    () =>
      category === 'All'
        ? EXPLORE_SCORES
        : EXPLORE_SCORES.filter((s) => s.category === category),
    [category]
  )

  const togglePreview = (sample) => {
    setPreviewError(null)
    const audio = audioRef.current
    if (!audio) return

    if (playingId === sample.id) {
      audio.pause()
      setPlayingId(null)
      return
    }

    let url = sample.audioUrl || null
    if (!url && CAN_SYNTHESIZE_PREVIEW) {
      url = blobCacheRef.current.get(sample.id)
      if (!url) {
        const notes = parseKern(sample.kernTokens, 0)
        url = URL.createObjectURL(renderWavBlob(notes, 100))
        blobCacheRef.current.set(sample.id, url)
      }
    }

    if (!url) {
      setPreviewError(
        `No pre-recorded preview file is bundled for "${sample.title}". Open it in Studio to synthesise audio.`
      )
      return
    }

    audio.pause()
    audio.src = url
    audio.currentTime = 0
    setProgress(0)
    setPlayingId(sample.id)
    audio.play().catch(() => {
      setPlayingId(null)
      setPreviewError('Playback was blocked by browser autoplay settings. Click Preview again.')
    })
  }

  const openInStudio = (sample) => {
    audioRef.current?.pause()
    setPlayingId(null)
    navigate('/studio', { state: { sampleId: sample.id } })
  }

  return (
    <motion.div
      className="page explore-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Burnt Sienna & Coral Editorial Hero */}
      <section className="explore-editorial-hero">
        <div className="container explore-hero-grid">
          <div className="explore-hero-copy">
            <span className="eyebrow eyebrow-ivory">Curated Piano Collections</span>
            <h1>
              Scores ready to <em>listen</em> &amp; reshape.
            </h1>
            <p className="explore-hero-lead">
              Browse Classical, Romantic, and Contemporary piano passages. Audition a phrase
              directly or send any piece straight into Cadenza Studio.
            </p>
            <div className="hero-actions">
              <Button to="/studio" variant="espresso" size="lg">
                Upload Your Own Score
              </Button>
            </div>
          </div>

          <div className="explore-hero-photo">
            <img
              src="/images/piano-craft.jpg"
              alt="Acoustic piano hammers, strings, and manuscript sheets"
            />
          </div>
        </div>
      </section>

      {/* Curated Collection on Warm Ivory */}
      <section className="section section-ivory">
        <div className="container">
          <div className="explore-toolbar">
            <div>
              <span className="eyebrow eyebrow-sienna">Repertoire Library</span>
              <h2>Choose a piece to audition or edit</h2>
            </div>

            <div className="category-tabs" role="tablist" aria-label="Music categories">
              {EXPLORE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  className={'category-tab' + (category === cat ? ' is-active' : '')}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {previewError && (
            <div className="error-banner" role="alert">
              <span>{previewError}</span>
              <button type="button" className="link-btn" onClick={() => setPreviewError(null)}>
                Dismiss
              </button>
            </div>
          )}

          <div className="explore-grid">
            {filteredScores.map((sample, idx) => {
              const isPlaying = playingId === sample.id
              const hasAudio = Boolean(sample.audioUrl || CAN_SYNTHESIZE_PREVIEW)
              return (
                <motion.article
                  key={sample.id}
                  className="score-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: (idx % 3) * 0.05, duration: 0.45, ease }}
                >
                  <div className="score-card-preview">
                    {previewUrls[sample.id] ? (
                      <img
                        src={previewUrls[sample.id]}
                        alt={`Sheet music preview for ${sample.title}`}
                        loading="lazy"
                      />
                    ) : (
                      <div className="score-preview-fallback">𝄞 {sample.title}</div>
                    )}
                    <span className="score-cat-badge">{sample.category}</span>
                  </div>

                  <div className="score-card-body">
                    <div className="score-meta-row">
                      <span>{sample.keySignature}</span>
                      <span>·</span>
                      <span>{sample.meter}</span>
                      <span>·</span>
                      <span>{sample.mood}</span>
                    </div>

                    <h3>{sample.title}</h3>
                    <p className="score-composer">{sample.composer}</p>
                    <p className="score-desc">{sample.description}</p>

                    <div className="score-card-actions">
                      {hasAudio ? (
                        <button
                          type="button"
                          className={'preview-audio-btn' + (isPlaying ? ' is-playing' : '')}
                          onClick={() => togglePreview(sample)}
                          aria-label={
                            isPlaying
                              ? `Pause audio preview for ${sample.title}`
                              : `Play audio preview for ${sample.title}`
                          }
                        >
                          <span className="preview-btn-icon" aria-hidden="true">
                            {isPlaying ? '❚❚' : '▶'}
                          </span>
                          <span>{isPlaying ? 'Pause Preview' : 'Audio Preview'}</span>
                          {isPlaying && (
                            <span
                              className="preview-progress-bar"
                              style={{ width: `${Math.round(progress * 100)}%` }}
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      ) : (
                        <span className="preview-unavailable">Audio rendered in Studio</span>
                      )}

                      <button
                        type="button"
                        className="studio-handoff-btn"
                        onClick={() => openInStudio(sample)}
                      >
                        Try this score in Studio →
                      </button>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Earth Brown Invitation */}
      <section className="section section-brown">
        <div className="container">
          <div className="explore-cta-box">
            <div>
              <span className="eyebrow eyebrow-ivory">Your Own Sheet Music</span>
              <h2>Have a printed score on your piano stand?</h2>
              <p>
                Bring any PNG or JPEG photograph into Cadenza Studio to extract symbols,
                refine uncertain notes, and render expressive piano playback.
              </p>
            </div>
            <Button to="/studio" variant="ivory" size="lg">
              Open Studio →
            </Button>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
