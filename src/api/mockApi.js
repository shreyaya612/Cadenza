// BROWSER DEMO ENGINE — generates real binary MIDI, MusicXML, and WAV blobs
// matching the exact contract of the Flask backend in realApi.js:
//   predict(file)                         -> { kern_tokens, confidence_scores }
//   convert(tokens, confs, { transpose }) -> { musicxml_url, midi_url, flagged_tokens }
//   synthesize(midi_url, { tempo })       -> { wav_url }

import { EXPLORE_SCORES } from '../config/exploreCatalog.js'

const delay = (ms) => new Promise((r) => setTimeout(r, ms))
const NOTE_BASE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }
const store = new Map() // midi_url -> unscaled notes (prevents tempo drift across renders)

function pickPreset(file) {
  const name = (file?.name || '').toLowerCase()
  const matched = EXPLORE_SCORES.find(
    (s) => name === s.filename.toLowerCase() || name.includes(s.id)
  )
  return matched || EXPLORE_SCORES[0]
}

export function parseKern(tokens, transpose = 0) {
  const notes = []
  let cursor = 0
  let bar = 0
  for (const raw of tokens) {
    const tok = String(raw || '').trim()
    if (!tok || tok.startsWith('*')) continue
    if (tok.startsWith('=')) {
      bar++
      continue
    }
    const m = /^(\d+)(\.*)(r|[a-gA-G]+)([#\-n]*)/.exec(tok)
    if (!m) continue
    const denom = Number(m[1])
    if (!denom) continue
    const ql = (4 / denom) * (2 - 1 / Math.pow(2, m[2].length))
    if (m[3] !== 'r') {
      const ch = m[3][0]
      const count = m[3].length
      const octave = ch === ch.toLowerCase() ? 3 + count : 4 - count
      let midi = 12 * (octave + 1) + NOTE_BASE[ch.toLowerCase()]
      for (const a of m[4]) midi += a === '#' ? 1 : a === '-' ? -1 : 0
      const shifted = Math.max(21, Math.min(108, midi + transpose))
      notes.push({ midi: shifted, start: cursor, dur: ql, bar })
    }
    cursor += ql
  }
  return notes
}

function buildMidi(notes) {
  const TPQ = 480
  const vlq = (v) => {
    const o = [v & 0x7f]
    v >>= 7
    while (v > 0) {
      o.unshift((v & 0x7f) | 0x80)
      v >>= 7
    }
    return o
  }
  const ev = []
  notes.forEach((n) => {
    ev.push({ t: Math.round(n.start * TPQ), on: 1, m: n.midi })
    ev.push({ t: Math.round((n.start + n.dur) * TPQ), on: 0, m: n.midi })
  })
  ev.sort((a, b) => a.t - b.t || a.on - b.on)
  const us = Math.round(60000000 / 96)
  const body = [0x00, 0xff, 0x51, 0x03, (us >> 16) & 255, (us >> 8) & 255, us & 255]
  let last = 0
  ev.forEach((e) => {
    body.push(...vlq(e.t - last), e.on ? 0x90 : 0x80, e.m & 127, e.on ? 84 : 0)
    last = e.t
  })
  body.push(0x00, 0xff, 0x2f, 0x00)
  const head = [0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1, TPQ >> 8, TPQ & 255]
  const len = body.length
  const trk = [
    0x4d,
    0x54,
    0x72,
    0x6b,
    (len >>> 24) & 255,
    (len >>> 16) & 255,
    (len >>> 8) & 255,
    len & 255,
  ]
  return new Blob([new Uint8Array([...head, ...trk, ...body])], { type: 'audio/midi' })
}

function buildMusicXml(notes) {
  const STEP = ['C', 'C', 'D', 'D', 'E', 'F', 'F', 'G', 'G', 'A', 'A', 'B']
  const ALTER = [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0]
  const bars = {}
  notes.forEach((n) => {
    bars[n.bar] = bars[n.bar] || []
    bars[n.bar].push(n)
  })
  const keys = Object.keys(bars).sort((a, b) => Number(a) - Number(b))
  const measures = (keys.length ? keys : ['0'])
    .map((k, i) => {
      const attrs =
        i === 0
          ? '<attributes><divisions>4</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>'
          : ''
      const ns = (bars[k] || [])
        .map((n) => {
          const pc = ((n.midi % 12) + 12) % 12
          const alter = ALTER[pc] ? `<alter>${ALTER[pc]}</alter>` : ''
          return `<note><pitch><step>${STEP[pc]}</step>${alter}<octave>${Math.floor(n.midi / 12) - 1}</octave></pitch><duration>${Math.max(1, Math.round(n.dur * 4))}</duration></note>`
        })
        .join('')
      return `<measure number="${i + 1}">${attrs}${ns}</measure>`
    })
    .join('')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<score-partwise version="3.1"><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">${measures}</part></score-partwise>`
  return new Blob([xml], { type: 'application/vnd.recordare.musicxml+xml' })
}

export function renderWavBlob(notes, tempoPct = 100) {
  const SR = 22050
  const safeTempo = Math.max(50, Math.min(150, Number(tempoPct) || 100))
  const spb = 60 / (96 * (safeTempo / 100))
  const endBeat = notes.length ? Math.max(...notes.map((n) => n.start + n.dur)) : 1
  const total = Math.ceil((endBeat * spb + 1.4) * SR)
  const buf = new Float32Array(total)
  const TAU = Math.PI * 2
  for (const n of notes) {
    const f = 440 * Math.pow(2, (n.midi - 69) / 12)
    const s0 = Math.floor(n.start * spb * SR)
    const hold = n.dur * spb
    const len = Math.floor((hold + 1.05) * SR)
    for (let i = 0; i < len && s0 + i < total; i++) {
      const t = i / SR
      const att = Math.min(1, t / 0.008)
      const dec = Math.exp(-t * (1.7 + f / 1050))
      const rel = t > hold ? Math.exp(-(t - hold) * 6.5) : 1
      const s =
        Math.sin(TAU * f * t) +
        0.48 * Math.sin(2 * TAU * f * t) * Math.exp(-t * 2.8) +
        0.24 * Math.sin(3 * TAU * f * t) * Math.exp(-t * 4.8) +
        0.12 * Math.sin(4 * TAU * f * t) * Math.exp(-t * 7.5) +
        0.05 * Math.sin(5 * TAU * f * t) * Math.exp(-t * 10)
      buf[s0 + i] += s * att * dec * rel * 0.28
    }
  }
  let peak = 0.0001
  for (let i = 0; i < total; i++) peak = Math.max(peak, Math.abs(buf[i]))
  const out = new DataView(new ArrayBuffer(44 + total * 2))
  const str = (o, s) => [...s].forEach((c, i) => out.setUint8(o + i, c.charCodeAt(0)))
  str(0, 'RIFF')
  out.setUint32(4, 36 + total * 2, true)
  str(8, 'WAVEfmt ')
  out.setUint32(16, 16, true)
  out.setUint16(20, 1, true)
  out.setUint16(22, 1, true)
  out.setUint32(24, SR, true)
  out.setUint32(28, SR * 2, true)
  out.setUint16(32, 2, true)
  out.setUint16(34, 16, true)
  str(36, 'data')
  out.setUint32(40, total * 2, true)
  for (let i = 0; i < total; i++) {
    out.setInt16(44 + i * 2, Math.round((buf[i] / peak) * 0.85 * 32767), true)
  }
  return new Blob([out], { type: 'audio/wav' })
}

export async function predict(file) {
  await delay(1250)
  const preset = pickPreset(file)
  const low = preset.lowIndices || {}
  const confidence_scores = preset.kernTokens.map((tok, i) => {
    if (low[i] !== undefined) return low[i]
    if (tok.startsWith('*') || tok.startsWith('=')) return 0.99
    return Number((0.84 + ((i * 7) % 15) * 0.01).toFixed(2))
  })
  return { kern_tokens: [...preset.kernTokens], confidence_scores }
}

export async function convert(tokens, confidences, { transpose = 0 } = {}) {
  await delay(420)
  const notes = parseKern(tokens, transpose)
  const midi_url = URL.createObjectURL(buildMidi(notes))
  store.set(midi_url, notes)
  return {
    midi_url,
    musicxml_url: URL.createObjectURL(buildMusicXml(notes)),
    flagged_tokens: tokens
      .map((token, i) => ({ token_index: i, token, confidence: confidences[i] ?? 1 }))
      .filter((t) => t.confidence < 0.7),
  }
}

export async function synthesize(midi_url, { tempo = 100 } = {}) {
  await delay(360)
  return { wav_url: URL.createObjectURL(renderWavBlob(store.get(midi_url) || [], tempo)) }
}
