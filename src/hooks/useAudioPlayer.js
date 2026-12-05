import { useEffect, useRef, useState, useCallback } from 'react'

// Wraps an <audio> element + Web Audio AnalyserNode for genuine audio-reactive visualization.
export default function useAudioPlayer(src) {
  const audioRef = useRef(null)
  const ctxRef = useRef(null)
  const analyserRef = useRef(null)
  const sourceNodeRef = useRef(null)

  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolumeState] = useState(0.9)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const a = new Audio()
    a.preload = 'auto'
    a.volume = 0.9
    audioRef.current = a

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onEnd = () => {
      setPlaying(false)
      setTime(0)
    }
    const onTime = () => setTime(a.currentTime || 0)
    const onMeta = () => {
      setDuration(Number.isFinite(a.duration) ? a.duration : 0)
      setLoading(false)
      setError(null)
    }
    const onCanPlay = () => setLoading(false)
    const onWaiting = () => setLoading(true)
    const onError = () => {
      setPlaying(false)
      setLoading(false)
      setError('Unable to load the generated audio file.')
    }

    a.addEventListener('play', onPlay)
    a.addEventListener('pause', onPause)
    a.addEventListener('ended', onEnd)
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('loadedmetadata', onMeta)
    a.addEventListener('canplay', onCanPlay)
    a.addEventListener('waiting', onWaiting)
    a.addEventListener('error', onError)

    return () => {
      a.pause()
      a.removeEventListener('play', onPlay)
      a.removeEventListener('pause', onPause)
      a.removeEventListener('ended', onEnd)
      a.removeEventListener('timeupdate', onTime)
      a.removeEventListener('loadedmetadata', onMeta)
      a.removeEventListener('canplay', onCanPlay)
      a.removeEventListener('waiting', onWaiting)
      a.removeEventListener('error', onError)
      a.src = ''
      try {
        sourceNodeRef.current?.disconnect()
        analyserRef.current?.disconnect()
        if (ctxRef.current && ctxRef.current.state !== 'closed') {
          ctxRef.current.close().catch(() => {})
        }
      } catch {
        // Ignore cleanup errors on already-closed AudioContext
      }
      sourceNodeRef.current = null
      analyserRef.current = null
      ctxRef.current = null
    }
  }, [])

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    if (!src) {
      a.pause()
      a.removeAttribute('src')
      setPlaying(false)
      setTime(0)
      setDuration(0)
      setLoading(false)
      return
    }

    const wasPlaying = !a.paused
    setError(null)
    setLoading(true)
    a.crossOrigin = src.startsWith('blob:') || src.startsWith('data:') ? null : 'anonymous'
    a.src = src
    a.load()
    setTime(0)

    if (wasPlaying) {
      a.play().catch(() => {
        setPlaying(false)
      })
    }
  }, [src])

  const ensureGraph = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return
      const ctx = new AudioCtx()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 512
      analyser.smoothingTimeConstant = 0.78
      analyser.minDecibels = -85
      analyser.maxDecibels = -12
      const source = ctx.createMediaElementSource(a)
      source.connect(analyser)
      analyser.connect(ctx.destination)
      ctxRef.current = ctx
      analyserRef.current = analyser
      sourceNodeRef.current = source
    }
    if (ctxRef.current?.state === 'suspended') {
      ctxRef.current.resume().catch(() => {})
    }
  }, [])

  const toggle = useCallback(() => {
    const a = audioRef.current
    if (!a || !a.src) return
    setError(null)
    ensureGraph()
    if (a.paused) {
      a.play().catch(() => {
        setError('Playback was blocked by browser autoplay rules. Click Play again to start.')
      })
    } else {
      a.pause()
    }
  }, [ensureGraph])

  const seek = useCallback((t) => {
    const a = audioRef.current
    if (!a || !Number.isFinite(t)) return
    a.currentTime = Math.max(0, Math.min(t, a.duration || t))
    setTime(a.currentTime)
  }, [])

  const setVolume = useCallback((v) => {
    const clamped = Math.max(0, Math.min(1, v))
    setVolumeState(clamped)
    if (audioRef.current) {
      audioRef.current.volume = clamped
      if (clamped > 0 && audioRef.current.muted) {
        audioRef.current.muted = false
        setMuted(false)
      }
    }
  }, [])

  const toggleMute = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    const next = !a.muted
    a.muted = next
    setMuted(next)
  }, [])

  return {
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
  }
}
