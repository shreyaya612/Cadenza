import { motion } from 'framer-motion'
import Button from '../components/ui/Button.jsx'

const ease = [0.16, 1, 0.3, 1]

function StageDiagram({ index }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 280 170" className="stage-diagram" aria-hidden="true">
        <rect x="24" y="18" width="232" height="134" rx="10" fill="#292322" />
        <rect x="44" y="36" width="192" height="98" rx="6" fill="none" stroke="#E85B40" strokeWidth="1.5" strokeDasharray="6 5" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="66" x2="214" y1={66 + i * 9} y2={66 + i * 9} stroke="#F4E9D5" strokeOpacity="0.32" strokeWidth="1.1" />
        ))}
        <circle cx="140" cy="84" r="22" fill="#E85B40" />
        <path d="M140 94V74M133 81l7-7 7 7" fill="none" stroke="#F4E9D5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="140" y="124" textAnchor="middle" fill="#F4E9D5" fontSize="10" fontFamily="Inter, sans-serif">
          PNG or JPG score page
        </text>
      </svg>
    )
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 280 170" className="stage-diagram" aria-hidden="true">
        <rect x="24" y="18" width="232" height="134" rx="10" fill="#292322" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="46" x2="234" y1={52 + i * 10} y2={52 + i * 10} stroke="#F4E9D5" strokeOpacity="0.35" strokeWidth="1.2" />
        ))}
        <rect x="116" y="42" width="38" height="60" rx="6" fill="#E85B40" fillOpacity="0.22" stroke="#E85B40" strokeWidth="1.4" />
        <ellipse cx="82" cy="82" rx="7" ry="5" transform="rotate(-15 82 82)" fill="#F4E9D5" />
        <line x1="88" y1="82" x2="88" y2="54" stroke="#F4E9D5" strokeWidth="1.6" />
        <ellipse cx="135" cy="72" rx="7" ry="5" transform="rotate(-15 135 72)" fill="#E85B40" />
        <line x1="141" y1="72" x2="141" y2="46" stroke="#E85B40" strokeWidth="1.6" />
        <ellipse cx="190" cy="62" rx="7" ry="5" transform="rotate(-15 190 62)" fill="#F4E9D5" />
        <line x1="196" y1="62" x2="196" y2="88" stroke="#F4E9D5" strokeWidth="1.6" />
        <rect x="64" y="116" width="40" height="18" rx="4" fill="#73745A" />
        <text x="84" y="128" textAnchor="middle" fill="#F4E9D5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">4e</text>
        <rect x="115" y="116" width="40" height="18" rx="4" fill="#913F28" stroke="#E85B40" strokeWidth="1" />
        <text x="135" y="128" textAnchor="middle" fill="#F4E9D5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">4f?</text>
        <rect x="166" y="116" width="40" height="18" rx="4" fill="#73745A" />
        <text x="186" y="128" textAnchor="middle" fill="#F4E9D5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">4g</text>
      </svg>
    )
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 280 170" className="stage-diagram" aria-hidden="true">
        <rect x="24" y="18" width="232" height="134" rx="10" fill="#292322" />
        <rect x="46" y="42" width="188" height="36" rx="6" fill="#372F2D" stroke="#E85B40" strokeOpacity="0.7" />
        <circle cx="64" cy="60" r="8" fill="#E85B40" />
        <text x="64" y="63" textAnchor="middle" fill="#F4E9D5" fontSize="9" fontWeight="700">!</text>
        <text x="80" y="57" fill="#F4E9D5" fontSize="10" fontFamily="Inter, sans-serif">Uncertain note (58%)</text>
        <rect x="80" y="64" width="76" height="5" rx="2.5" fill="#854B25" />
        <rect x="80" y="64" width="44" height="5" rx="2.5" fill="#E85B40" />
        <rect x="184" y="50" width="38" height="20" rx="4" fill="#913F28" />
        <text x="203" y="63" textAnchor="middle" fill="#F4E9D5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">4f → 4g</text>

        <rect x="46" y="92" width="188" height="36" rx="6" fill="#372F2D" stroke="#73745A" />
        <circle cx="64" cy="110" r="8" fill="#73745A" />
        <text x="64" y="113" textAnchor="middle" fill="#F4E9D5" fontSize="9" fontWeight="700">✓</text>
        <text x="80" y="113" fill="#F4E9D5" fontSize="10" fontFamily="Inter, sans-serif">Confirmed &amp; ready for MIDI</text>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 280 170" className="stage-diagram" aria-hidden="true">
      <rect x="24" y="18" width="232" height="134" rx="10" fill="#292322" />
      <g>
        {[26, 42, 66, 48, 78, 54, 88, 62, 74, 44, 58, 34].map((h, i) => (
          <rect
            key={i}
            x={54 + i * 14}
            y={82 - h / 2}
            width="6"
            height={h}
            rx="3"
            fill={i % 3 === 0 ? '#F4E9D5' : i % 2 === 0 ? '#E85B40' : '#913F28'}
          />
        ))}
      </g>
      <rect x="52" y="122" width="52" height="18" rx="4" fill="#854B25" />
      <text x="78" y="134" textAnchor="middle" fill="#F4E9D5" fontSize="9" fontFamily="JetBrains Mono, monospace">.MID</text>
      <rect x="114" y="122" width="52" height="18" rx="4" fill="#E85B40" />
      <text x="140" y="134" textAnchor="middle" fill="#F4E9D5" fontSize="9" fontFamily="JetBrains Mono, monospace">.WAV</text>
      <rect x="176" y="122" width="52" height="18" rx="4" fill="#73745A" />
      <text x="202" y="134" textAnchor="middle" fill="#F4E9D5" fontSize="9" fontFamily="JetBrains Mono, monospace">.XML</text>
    </svg>
  )
}

const stages = [
  {
    step: 'Stage 01',
    title: 'Upload sheet music',
    summary: 'Start with a clear scan or photograph of piano notation.',
    detail:
      'Drop in a PNG or JPEG image of your score. Cadenza checks image clarity and prepares the staves so every notehead, stem, and rest is isolated cleanly.',
    points: ['Supports PNG & JPG images', 'Instant on-screen score preview', 'Curated sample scores ready to test'],
  },
  {
    step: 'Stage 02',
    title: 'Recognise musical notation',
    summary: 'Visual reading translates ink on staff lines into musical symbols.',
    detail:
      'Just as a musician reads pitch height and rhythm from left to right, Cadenza reads the score and assigns a confidence score to every symbol.',
    points: ['Identifies clefs, barlines, notes & rests', 'Attaches a confidence score to each symbol', 'Flags anything ambiguous instead of guessing silently'],
  },
  {
    step: 'Stage 03',
    title: 'Review and correct predictions',
    summary: 'Stay in full artistic control before a single note is rendered.',
    detail:
      'Inspect your original sheet music side-by-side with the recognised symbols. Any uncertain prediction is highlighted so you can confirm or adjust it.',
    points: ['Original prediction preserved for reference', 'Quick symbol picker or direct notation edit', 'Validates musical syntax before building MIDI'],
  },
  {
    step: 'Stage 04',
    title: 'Generate and download music',
    summary: 'Listen, refine tempo and key, and take your files anywhere.',
    detail:
      'Cadenza converts your verified score into MusicXML and MIDI, then renders piano audio. Slow down difficult passages, transpose keys, and download all three formats.',
    points: ['Tempo control from 50% to 150%', 'Key transposition from -12 to +12 semitones', 'Download WAV, MIDI, and MusicXML'],
  },
]

const formats = [
  {
    ext: '.WAV',
    title: 'Playable Piano Audio',
    desc: 'Uncompressed piano audio ready to listen to on any device or share directly.',
  },
  {
    ext: '.MID',
    title: 'Editable MIDI Sequence',
    desc: 'Universal note and timing data ready for Logic, Ableton, GarageBand, or FL Studio.',
  },
  {
    ext: '.MUSICXML',
    title: 'Structured Digital Notation',
    desc: 'Open your corrected score inside MuseScore, Dorico, Sibelius, or Finale.',
  },
]

export default function HowItWorks() {
  return (
    <motion.div
      className="page how-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Hero */}
      <section className="subpage-coral-hero">
        <div className="container">
          <span className="eyebrow eyebrow-ivory">The Workflow</span>
          <h1>
            From printed page to <em>piano performance</em> in four clear steps.
          </h1>
          <p className="subpage-hero-lead">
            Here is how Cadenza reads a photograph of sheet music, lets you double-check
            uncertain notes, and turns the piece into playable sound.
          </p>
        </div>
      </section>

      {/* Four-Stage Visual Journey on Ivory */}
      <section className="section section-ivory">
        <div className="container journey-stack">
          {stages.map((s, idx) => (
            <motion.article
              key={s.step}
              className={'journey-row' + (idx % 2 === 1 ? ' is-reversed' : '')}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease }}
            >
              <div className="journey-visual">
                <StageDiagram index={idx} />
              </div>
              <div className="journey-copy">
                <span className="eyebrow eyebrow-sienna">{s.step}</span>
                <h2>{s.title}</h2>
                <p className="journey-summary">{s.summary}</p>
                <p className="journey-detail">{s.detail}</p>
                <ul className="journey-bullets">
                  {s.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Formats on Earth Brown */}
      <section className="section section-brown">
        <div className="container">
          <div className="editorial-section-head light-head">
            <div>
              <span className="eyebrow eyebrow-ivory">Three Formats, One Session</span>
              <h2>Built to fit your musical toolkit</h2>
            </div>
          </div>

          <div className="format-grid">
            {formats.map((f) => (
              <div className="format-card" key={f.ext}>
                <span className="format-ext">{f.ext}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="center-cta">
            <Button to="/studio" variant="ivory" size="lg">
              Try It in the Studio →
            </Button>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
