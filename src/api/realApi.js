// REAL BACKEND — Flask API wrapping Stage 1/2/3 pipelines.
// Preserves exact endpoint contract: /api/predict, /api/convert, /api/synthesize.
const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '')

function resolveUrl(url) {
  if (!url) return url
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('blob:')) return url
  return `${BASE}${url.startsWith('/') ? '' : '/'}${url}`
}

async function post(path, body, isForm = false) {
  let res
  try {
    res = await fetch(`${BASE}${path}`, {
      method: 'POST',
      headers: isForm ? undefined : { 'Content-Type': 'application/json' },
      body: isForm ? body : JSON.stringify(body),
    })
  } catch (networkErr) {
    throw new Error(
      `Unable to reach the Cadenza backend at ${BASE}. Ensure the Flask server is running.`
    )
  }

  let payload = null
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    payload = await res.json().catch(() => null)
  }

  if (!res.ok) {
    const detail = payload?.error || payload?.message || `HTTP ${res.status}`
    throw new Error(`${path} failed: ${detail}`)
  }

  return payload
}

// Stage 1 -> { kern_tokens: string[], confidence_scores: number[] }
export function predict(file) {
  const fd = new FormData()
  fd.append('image', file)
  return post('/api/predict', fd, true)
}

// Stage 2 -> { musicxml_url, midi_url, flagged_tokens } (transpose applied BEFORE MIDI export)
export async function convert(tokens, confidences, { transpose = 0 } = {}) {
  const data = await post('/api/convert', {
    kern_tokens: tokens,
    confidence_scores: confidences,
    transpose,
  })
  return {
    ...data,
    midi_url: resolveUrl(data.midi_url),
    musicxml_url: resolveUrl(data.musicxml_url),
  }
}

// Stage 3 -> { wav_url } (tempo % scales MIDI timing BEFORE FluidSynth render)
export async function synthesize(midi_url, { tempo = 100 } = {}) {
  const data = await post('/api/synthesize', { midi_url, tempo })
  return {
    ...data,
    wav_url: resolveUrl(data.wav_url),
  }
}
