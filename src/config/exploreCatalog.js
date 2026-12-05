// Curated piano sheet music collections for Explore Music & Studio quick-start.
// Every sample provides real **kern notation tokens and renders an authentic PNG score preview.

export const EXPLORE_CATEGORIES = ['All', 'Classical', 'Romantic', 'Contemporary']

export const EXPLORE_SCORES = [
  {
    id: 'ode-to-joy',
    title: 'Ode to Joy (Theme)',
    composer: 'Ludwig van Beethoven',
    category: 'Classical',
    keySignature: 'C Major',
    meter: '4/4',
    mood: 'Radiant · Stepwise',
    description:
      'A clear, singable four-measure melody ideal for exploring notation recognition, tempo shaping, and transposition.',
    filename: 'ode-to-joy-sample.png',
    kernTokens: [
      '*clefG2', '*M4/4', '=1',
      '4e', '4e', '4f', '4g', '=2',
      '4g', '4f', '4e', '4d', '=3',
      '4c', '4c', '4d', '4e', '=4',
      '4.e', '8d', '2d', '=5',
    ],
    lowIndices: { 5: 0.46, 10: 0.58, 17: 0.52 },
    previewNotes: [
      { step: 'e', dur: 4 }, { step: 'e', dur: 4 }, { step: 'f', dur: 4 }, { step: 'g', dur: 4 },
      { step: 'g', dur: 4 }, { step: 'f', dur: 4 }, { step: 'e', dur: 4 }, { step: 'd', dur: 4 },
      { step: 'c', dur: 4 }, { step: 'c', dur: 4 }, { step: 'd', dur: 4 }, { step: 'e', dur: 4 },
      { step: 'e', dur: 4, dot: true }, { step: 'd', dur: 8 }, { step: 'd', dur: 2 },
    ],
  },
  {
    id: 'minuet-in-g',
    title: 'Minuet in G Major (BWV Anh. 114)',
    composer: 'Christian Petzold · Bach Notebook',
    category: 'Classical',
    keySignature: 'G Major',
    meter: '3/4',
    mood: 'Graceful · Dance',
    description:
      'Lilting triple-meter Baroque phrasing with brisk eighth-note runs and a bright upper-register cadence.',
    filename: 'minuet-in-g-sample.png',
    kernTokens: [
      '*clefG2', '*M3/4', '=1',
      '4d', '8g', '8a', '8b', '8cc', '=2',
      '4dd', '4g', '4g', '=3',
      '4ee', '8cc', '8dd', '8ee', '8ff#', '=4',
      '2.gg', '=5',
    ],
    lowIndices: { 4: 0.51, 10: 0.44, 15: 0.61 },
    previewNotes: [
      { step: 'd', dur: 4 }, { step: 'g', dur: 8 }, { step: 'a', dur: 8 }, { step: 'b', dur: 8 }, { step: 'c5', dur: 8 },
      { step: 'd5', dur: 4 }, { step: 'g', dur: 4 }, { step: 'g', dur: 4 },
      { step: 'e5', dur: 4 }, { step: 'c5', dur: 8 }, { step: 'd5', dur: 8 }, { step: 'e5', dur: 8 }, { step: 'f5', dur: 8, sharp: true },
      { step: 'g5', dur: 2, dot: true },
    ],
  },
  {
    id: 'nocturne-motif',
    title: 'Nocturne in E♭ Motif',
    composer: 'Frédéric Chopin (Adapted)',
    category: 'Romantic',
    keySignature: 'E♭ Major',
    meter: '4/4',
    mood: 'Lyrical · Cantabile',
    description:
      'Expressive Romantic cantabile line rising through wide singing intervals, suited for slower expressive tempos.',
    filename: 'nocturne-motif-sample.png',
    kernTokens: [
      '*clefG2', '*M4/4', '=1',
      '4b-', '2gg', '8ff', '8gg', '=2',
      '4.ff', '8ee-', '4dd', '4cc', '=3',
      '4b-', '4g', '4.ee-', '8dd', '=4',
      '2cc', '2b-', '=5',
    ],
    lowIndices: { 4: 0.53, 9: 0.62, 14: 0.49 },
    previewNotes: [
      { step: 'b', dur: 4, flat: true }, { step: 'g5', dur: 2 }, { step: 'f5', dur: 8 }, { step: 'g5', dur: 8 },
      { step: 'f5', dur: 4, dot: true }, { step: 'e5', dur: 8, flat: true }, { step: 'd5', dur: 4 }, { step: 'c5', dur: 4 },
      { step: 'b', dur: 4, flat: true }, { step: 'g', dur: 4 }, { step: 'e5', dur: 4, dot: true }, { step: 'd5', dur: 8 },
      { step: 'c5', dur: 2 }, { step: 'b', dur: 2 },
    ],
  },
  {
    id: 'traumerei-echo',
    title: 'Träumerei Echo',
    composer: 'Robert Schumann (Adapted)',
    category: 'Romantic',
    keySignature: 'F Major',
    meter: '4/4',
    mood: 'Dreamlike · Warm',
    description:
      'Gentle rising fourths and suspended Romantic harmonies crafted for testing warm piano synthesis and key shifts.',
    filename: 'traumerei-echo-sample.png',
    kernTokens: [
      '*clefG2', '*M4/4', '=1',
      '4c', '2.f', '=2',
      '8e', '8f', '8g', '8a', '4cc', '4f', '=3',
      '4d', '4b-', '4a', '4g', '=4',
      '2.f', '4r', '=5',
    ],
    lowIndices: { 3: 0.56, 8: 0.47, 13: 0.64 },
    previewNotes: [
      { step: 'c', dur: 4 }, { step: 'f', dur: 2, dot: true },
      { step: 'e', dur: 8 }, { step: 'f', dur: 8 }, { step: 'g', dur: 8 }, { step: 'a', dur: 8 }, { step: 'c5', dur: 4 }, { step: 'f', dur: 4 },
      { step: 'd', dur: 4 }, { step: 'b', dur: 4, flat: true }, { step: 'a', dur: 4 }, { step: 'g', dur: 4 },
      { step: 'f', dur: 2, dot: true },
    ],
  },
  {
    id: 'clair-de-lune',
    title: 'Clair de Lune (Opening Phrase)',
    composer: 'Claude Debussy (Adapted)',
    category: 'Contemporary',
    keySignature: 'D♭ / C♯ Impression',
    meter: '3/4',
    mood: 'Atmospheric · Nocturnal',
    description:
      'Floating descending thirds in soft nocturnal light — ideal for testing atmospheric playback and subtle transposition.',
    filename: 'clair-de-lune-sample.png',
    kernTokens: [
      '*clefG2', '*M3/4', '=1',
      '4r', '4aa-', '4ff', '=2',
      '4.dd-', '8ee-', '4dd-', '=3',
      '4cc', '4dd-', '4cc', '=4',
      '2.b-', '=5',
    ],
    lowIndices: { 4: 0.48, 8: 0.59, 12: 0.55 },
    previewNotes: [
      { step: 'a5', dur: 4, flat: true }, { step: 'f5', dur: 4 },
      { step: 'd5', dur: 4, dot: true, flat: true }, { step: 'e5', dur: 8, flat: true }, { step: 'd5', dur: 4, flat: true },
      { step: 'c5', dur: 4 }, { step: 'd5', dur: 4, flat: true }, { step: 'c5', dur: 4 },
      { step: 'b', dur: 2, dot: true, flat: true },
    ],
  },
  {
    id: 'midnight-prelude',
    title: 'Midnight Glass Prelude',
    composer: 'Cadenza Studio Sketch',
    category: 'Contemporary',
    keySignature: 'C Minor / Modal',
    meter: '4/4',
    mood: 'Minimalist · Flowing',
    description:
      'Hypnotic contemporary eighth-note ostinato weaving ascending arpeggios across the upper treble staff.',
    filename: 'midnight-prelude-sample.png',
    kernTokens: [
      '*clefG2', '*M4/4', '=1',
      '8c', '8e-', '8g', '8cc', '8ee-', '8g', '8cc', '8ee-', '=2',
      '8c', '8d', '8a-', '8dd', '8ff', '8a-', '8dd', '8ff', '=3',
      '8B', '8d', '8g', '8dd', '8ff', '8g', '8dd', '8ff', '=4',
      '2.cc', '4r', '=5',
    ],
    lowIndices: { 6: 0.54, 14: 0.48, 22: 0.63 },
    previewNotes: [
      { step: 'c', dur: 8 }, { step: 'e', dur: 8, flat: true }, { step: 'g', dur: 8 }, { step: 'c5', dur: 8 },
      { step: 'e5', dur: 8, flat: true }, { step: 'g', dur: 8 }, { step: 'c5', dur: 8 }, { step: 'e5', dur: 8, flat: true },
      { step: 'c', dur: 8 }, { step: 'd', dur: 8 }, { step: 'a', dur: 8, flat: true }, { step: 'd5', dur: 8 },
      { step: 'f5', dur: 8 }, { step: 'g', dur: 8 }, { step: 'c5', dur: 2, dot: true },
    ],
  },
]

const STEP_Y = {
  c: 186,
  d: 177,
  e: 168,
  f: 159,
  g: 150,
  a: 141,
  b: 132,
  c5: 123,
  d5: 114,
  e5: 105,
  f5: 96,
  g5: 87,
  a5: 78,
}

export function drawScoreCanvas(sample, width = 920, height = 260) {
  const c = document.createElement('canvas')
  c.width = width
  c.height = height
  const g = c.getContext('2d')

  // Warm ivory score paper
  g.fillStyle = '#faf5ec'
  g.fillRect(0, 0, width, height)

  // Subtle top accent border
  g.fillStyle = '#6f162c'
  g.fillRect(0, 0, width, 4)

  // Title & composer engraving
  g.fillStyle = '#14182e'
  g.font = 'bold 17px Georgia, serif'
  g.fillText(sample.title, 36, 38)

  g.fillStyle = '#6f162c'
  g.font = 'italic 13px Georgia, serif'
  g.fillText(`${sample.composer} · ${sample.meter}`, 36, 58)

  // Five staff lines
  g.strokeStyle = '#192246'
  g.lineWidth = 1.6
  for (let i = 0; i < 5; i++) {
    const y = 96 + i * 18
    g.beginPath()
    g.moveTo(36, y)
    g.lineTo(width - 36, y)
    g.stroke()
  }

  // Treble clef glyph & meter
  g.fillStyle = '#14182e'
  g.font = '64px Georgia, serif'
  g.fillText('𝄞', 40, 162)

  g.font = 'bold 20px Georgia, serif'
  g.fillText(sample.meter.split('/')[0] || '4', 92, 130)
  g.fillText(sample.meter.split('/')[1] || '4', 92, 164)

  // Notes
  const notes = sample.previewNotes || []
  const startX = 136
  const usable = width - startX - 56
  const stepX = notes.length > 1 ? usable / notes.length : usable

  notes.forEach((n, idx) => {
    const x = startX + idx * stepX + stepX * 0.35
    const y = STEP_Y[n.step] ?? 150
    const isHollow = n.dur <= 2

    if (n.sharp || n.flat) {
      g.fillStyle = '#6f162c'
      g.font = '18px Georgia, serif'
      g.fillText(n.sharp ? '♯' : '♭', x - 22, y + 6)
    }

    // Ledger line for middle C or high A
    if (n.step === 'c' || n.step === 'a5') {
      g.strokeStyle = '#192246'
      g.lineWidth = 1.5
      g.beginPath()
      g.moveTo(x - 16, y)
      g.lineTo(x + 16, y)
      g.stroke()
    }

    // Notehead
    g.beginPath()
    g.ellipse(x, y, 9.5, 7, -0.3, 0, Math.PI * 2)
    if (isHollow) {
      g.strokeStyle = '#14182e'
      g.lineWidth = 2.2
      g.stroke()
    } else {
      g.fillStyle = '#14182e'
      g.fill()
    }

    // Stem
    g.strokeStyle = '#14182e'
    g.lineWidth = 1.8
    const stemDown = y <= 132
    g.beginPath()
    if (stemDown) {
      g.moveTo(x - 8, y)
      g.lineTo(x - 8, y + 42)
    } else {
      g.moveTo(x + 8, y)
      g.lineTo(x + 8, y - 42)
    }
    g.stroke()

    // Eighth flag
    if (n.dur === 8) {
      g.beginPath()
      if (stemDown) {
        g.moveTo(x - 8, y + 42)
        g.quadraticCurveTo(x + 6, y + 32, x + 2, y + 20)
      } else {
        g.moveTo(x + 8, y - 42)
        g.quadraticCurveTo(x + 22, y - 32, x + 16, y - 20)
      }
      g.stroke()
    }

    // Dot
    if (n.dot) {
      g.fillStyle = '#14182e'
      g.beginPath()
      g.arc(x + 15, y - 2, 2.6, 0, Math.PI * 2)
      g.fill()
    }

    // Measure barline every 4 notes
    if (idx % 4 === 3 && idx < notes.length - 1) {
      const bx = x + stepX * 0.52
      g.strokeStyle = 'rgba(25, 34, 70, 0.55)'
      g.lineWidth = 1.4
      g.beginPath()
      g.moveTo(bx, 96)
      g.lineTo(bx, 168)
      g.stroke()
    }
  })

  // Closing double barline
  g.strokeStyle = '#192246'
  g.lineWidth = 1.5
  g.beginPath()
  g.moveTo(width - 42, 96)
  g.lineTo(width - 42, 168)
  g.stroke()
  g.lineWidth = 3.5
  g.beginPath()
  g.moveTo(width - 36, 96)
  g.lineTo(width - 36, 168)
  g.stroke()

  return c
}

export function renderSampleFile(sample) {
  return new Promise((resolve) => {
    const canvas = drawScoreCanvas(sample)
    canvas.toBlob((blob) => {
      resolve(new File([blob], sample.filename, { type: 'image/png' }))
    })
  })
}
