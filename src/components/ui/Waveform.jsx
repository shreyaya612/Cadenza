import { useEffect, useRef } from 'react'

// Real-time audio-reactive spectrum & amplitude visualization driven solely by Web Audio AnalyserNode.
// Settles calmly to a resting center line whenever playback pauses or stops.
const BAR_COUNT = 56

export default function Waveform({ analyserRef, playing = false, height = 160, resetKey }) {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const levelsRef = useRef(new Float32Array(BAR_COUNT))
  const liveRef = useRef({ analyserRef, playing })
  liveRef.current = { analyserRef, playing }

  useEffect(() => {
    levelsRef.current.fill(0)
  }, [resetKey])

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return undefined

    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    let width = 0
    let h = height
    let raf = 0
    let grad = null
    let freqData = null
    let timeData = null

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = wrap.clientWidth || 320
      h = wrap.clientHeight || height
      canvas.width = width * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      grad = ctx.createLinearGradient(0, 0, width, 0)
      grad.addColorStop(0, '#913F28')
      grad.addColorStop(0.28, '#E85B40')
      grad.addColorStop(0.5, '#F4E9D5')
      grad.addColorStop(0.72, '#E85B40')
      grad.addColorStop(1, '#913F28')
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    const draw = () => {
      const { analyserRef: aRef, playing: isPlaying } = liveRef.current
      const levels = levelsRef.current
      const analyzer = aRef?.current

      let activeEnergy = false

      if (isPlaying && analyzer) {
        const binCount = analyzer.frequencyBinCount
        if (!freqData || freqData.length !== binCount) {
          freqData = new Uint8Array(binCount)
        }
        if (!timeData || timeData.length !== analyzer.fftSize) {
          timeData = new Uint8Array(analyzer.fftSize)
        }
        analyzer.getByteFrequencyData(freqData)
        analyzer.getByteTimeDomainData(timeData)

        // Compute RMS loudness from time-domain samples to reflect overall dynamics
        let sq = 0
        for (let i = 0; i < timeData.length; i++) {
          const norm = (timeData[i] - 128) / 128
          sq += norm * norm
        }
        const rms = Math.min(1, Math.sqrt(sq / timeData.length) * 2.8)

        // Map lower-to-upper piano harmonic bins smoothly across BAR_COUNT
        const usableBins = Math.max(BAR_COUNT, Math.floor(binCount * 0.65))
        for (let i = 0; i < BAR_COUNT; i++) {
          // Symmetric distribution from center outward or low-to-high across bars
          const normIdx = i / (BAR_COUNT - 1)
          const binIdx = Math.min(
            usableBins - 1,
            Math.floor(Math.pow(normIdx, 1.35) * (usableBins - 1))
          )
          const rawFreq = freqData[binIdx] / 255
          const target = Math.min(1, rawFreq * 0.85 + rms * 0.28)
          const smooth = reduceMotion ? 0.25 : 0.34
          levels[i] = levels[i] + (target - levels[i]) * smooth
          if (levels[i] > 0.006) activeEnergy = true
        }
      } else {
        // Settle smoothly to stillness when paused or stopped
        for (let i = 0; i < BAR_COUNT; i++) {
          levels[i] *= reduceMotion ? 0.72 : 0.84
          if (levels[i] < 0.004) levels[i] = 0
          else activeEnergy = true
        }
      }

      ctx.clearRect(0, 0, width, h)

      // Subtle resting staff horizon line
      const midY = h / 2
      ctx.strokeStyle = 'rgba(244, 233, 213, 0.22)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, midY)
      ctx.lineTo(width, midY)
      ctx.stroke()

      const slot = width / BAR_COUNT
      const barW = Math.max(2.5, Math.min(7, slot * 0.52))
      const maxBarH = h * 0.86

      ctx.fillStyle = grad
      for (let i = 0; i < BAR_COUNT; i++) {
        const amp = levels[i]
        const barH = Math.max(3, amp * maxBarH)
        const x = i * slot + (slot - barW) / 2
        const y = midY - barH / 2
        const edgeFade = Math.min(1, (i + 1) / 5, (BAR_COUNT - i) / 5)

        ctx.globalAlpha = 0.28 + 0.72 * edgeFade * (0.35 + amp * 0.65)
        ctx.beginPath()
        if (ctx.roundRect) {
          ctx.roundRect(x, y, barW, barH, barW / 2)
        } else {
          ctx.rect(x, y, barW, barH)
        }
        ctx.fill()
      }
      ctx.globalAlpha = 1

      if (isPlaying || activeEnergy) {
        raf = requestAnimationFrame(draw)
      } else {
        raf = 0
      }
    }

    draw()
    return () => {
      if (raf) cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [height, playing, resetKey])

  return (
    <div
      ref={wrapRef}
      className={'waveform' + (playing ? ' is-active' : '')}
      style={{ height }}
      aria-label={playing ? 'Live audio spectrum responding to piano playback' : 'Audio spectrum idle'}
    >
      <canvas ref={canvasRef} />
    </div>
  )
}
