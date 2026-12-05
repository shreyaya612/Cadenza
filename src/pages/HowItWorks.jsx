import { motion } from 'framer-motion'
import Button from '../components/ui/Button.jsx'

const ease = [0.16, 1, 0.3, 1]

function StageIllustration({ index }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 280 170" className="stage-diagram" aria-hidden="true">
        <rect x="28" y="20" width="224" height="130" rx="12" fill="#0f162e" stroke="#dfba70" strokeOpacity="0.3" />
        <rect x="48" y="38" width="184" height="94" rx="8" fill="none" stroke="#e25445" strokeWidth="1.5" strokeDasharray="6 5" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="66" x2="214" y1={66 + i * 9} y2={66 + i * 9} stroke="#c4bfe6" strokeOpacity="0.32" strokeWidth="1.1" />
        ))}
        <circle cx="140" cy="84" r="22" fill="#6f162c" stroke="#f27263" strokeWidth="1.5" />
        <path d="M140 94V74M133 81l7-7 7 7" fill="none" stroke="#faf5ec" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="140" y="122" textAnchor="middle" fill="#c4bfe6" fontSize="10" fontFamily="Inter, sans-serif">
          PNG or JPG score page
        </text>
      </svg>
    )
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 280 170" className="stage-diagram" aria-hidden="true">
        <rect x="28" y="20" width="224" height="130" rx="12" fill="#0f162e" stroke="#dfba70" strokeOpacity="0.3" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="46" x2="234" y1={52 + i * 10} y2={52 + i * 10} stroke="#c4bfe6" strokeOpacity="0.35" strokeWidth="1.2" />
        ))}
        <rect x="116" y="42" width="38" height="60" rx="6" fill="#e25445" fillOpacity="0.18" stroke="#f27263" strokeWidth="1.4" />
        <ellipse cx="82" cy="82" rx="7" ry="5" transform="rotate(-15 82 82)" fill="#faf5ec" />
        <line x1="88" y1="82" x2="88" y2="54" stroke="#faf5ec" strokeWidth="1.6" />
        <ellipse cx="135" cy="72" rx="7" ry="5" transform="rotate(-15 135 72)" fill="#f27263" />
        <line x1="141" y1="72" x2="141" y2="46" stroke="#f27263" strokeWidth="1.6" />
        <ellipse cx="190" cy="62" rx="7" ry="5" transform="rotate(-15 190 62)" fill="#faf5ec" />
        <line x1="196" y1="62" x2="196" y2="88" stroke="#faf5ec" strokeWidth="1.6" />
        <rect x="64" y="116" width="40" height="18" rx="4" fill="#252552" />
        <text x="84" y="128" textAnchor="middle" fill="#faf5ec" fontSize="9.5" fontFamily="JetBrains Mono, monospace">4e</text>
        <rect x="115" y="116" width="40" height="18" rx="4" fill="#6f162c" stroke="#f27263" strokeWidth="1" />
        <text x="135" y="128" textAnchor="middle" fill="#faf5ec" fontSize="9.5" fontFamily="JetBrains Mono, monospace">4f?</text>
        <rect x="166" y="116" width="40" height="18" rx="4" fill="#252552" />
        <text x="186" y="128" textAnchor="middle" fill="#faf5ec" fontSize="9.5" fontFamily="JetBrains Mono, monospace">4g</text>
      </svg>
    )
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 280 170" className="stage-diagram" aria-hidden="true">
        <rect x="28" y="20" width="224" height="130" rx="12" fill="#0f162e" stroke="#dfba70" strokeOpacity="0.3" />
        <rect x="46" y="42" width="188" height="36" rx="7" fill="#192246" stroke="#e25445" strokeOpacity="0.6" />
        <circle cx="64" cy="60" r="8" fill="#e25445" fillOpacity="0.25" stroke="#f27263" />
        <text x="64" y="63" textAnchor="middle" fill="#f27263" fontSize="9" fontWeight="700">!</text>
        <text x="80" y="57" fill="#faf5ec" fontSize="10" fontFamily="Inter, sans-serif">Uncertain note (58%)</text>
        <rect x="80" y="64" width="76" height="5" rx="2.5" fill="#2e2c59" />
        <rect x="80" y="64" width="44" height="5" rx="2.5" fill="#f27263" />
        <rect x="184" y="50" width="38" height="20" rx="5" fill="#6f162c" />
        <text x="203" y="63" textAnchor="middle" fill="#faf5ec" fontSize="9.5" fontFamily="JetBrains Mono, monospace">4f → 4g</text>

        <rect x="46" y="92" width="188" height="36" rx="7" fill="#192246" stroke="#368762" strokeOpacity="0.7" />
        <circle cx="64" cy="110" r="8" fill="#368762" fillOpacity="0.25" stroke="#368762" />
        <text x="64" y="113" textAnchor="middle" fill="#7ce0af" fontSize="9" fontWeight="700">✓</text>
        <text x="80" y="113" fill="#c4bfe6" fontSize="10" fontFamily="Inter, sans-serif">Confirmed &amp; ready for MIDI</text>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 280 170" className="stage-diagram" aria-hidden="true">
      <rect x="28" y="20" width="224" height="130" rx="12" fill="#0f162e" stroke="#dfba70" strokeOpacity="0.3" />
      <g fill="#e25445">
        {[26, 42, 66, 48, 78, 54, 88, 62, 74, 44, 58, 34].map((h, i) => (
          <rect
            key={i}
            x={54 + i * 14}
            y={82 - h / 2}
            width="6"
            height={h}
            rx="3"
            fill={i % 3 === 0 ? '#dfba70' : i % 2 === 0 ? '#f27263' : '#94203b'}
          />
        ))}
      </g>
      <rect x="52" y="122" width="52" height="18" rx="4" fill="#252552" />
      <text x="78" y="134" textAnchor="middle" fill="#faf5ec" fontSize="9" fontFamily="JetBrains Mono, monospace">.MID</text>
      <rect x="114" y="122" width="52" height="18" rx="4" fill="#6f162c" />
      <text x="140" y="134" textAnchor="middle" fill="#faf5ec" fontSize="9" fontFamily="JetBrains Mono, monospace">.WAV</text>
      <rect x="176" y="122" width="52" height="18" rx="4" fill="#252552" />
      <text x="202" y="134" textAnchor="middle" fill="#faf5ec" fontSize="9" fontFamily="JetBrains Mono, monospace">.XML</text>
    </svg>
  )
}

const stages = [
  {
    step: 'Stage 01',
    title: 'Upload sheet music',
    summary: 'Start with a clear scan or photo of piano notation.',
    detail:
      'Drop in a PNG or JPEG image of your score. Cadenza checks image clarity and prepares the staves so every notehead, stem, and rest is isolated cleanly.',
    points: ['Supports PNG & JPG images', 'Instant on-screen score preview', 'Includes sample scores to test right away'],
  },
  {
    step: 'Stage 02',
    title: 'Recognise musical notation',
    summary: 'Visual reading translates ink on staff lines into musical symbols.',
    detail:
      'Just as a musician reads pitch height and rhythm from left to right, Cadenza’s recognition engine reads the score and scores how confident it is about every symbol.',
    points: ['Identifies clefs, barlines, notes & rests', 'Attaches a confidence score to each symbol', 'Flags anything ambiguous instead of guessing silently'],
  },
  {
    step: 'Stage 03',
    title: 'Review and correct predictions',
    summary: 'Stay in full artistic control before a single note is rendered.',
    detail:
      'You see your original sheet music side-by-side with the recognised symbols. Any uncertain prediction is highlighted so you can confirm or adjust it in seconds.',
    points: ['Original prediction preserved for reference', 'Quick symbol picker or direct notation edit', 'Validates musical syntax before building MIDI'],
  },
  {
    step: 'Stage 04',
    title: 'Generate and download music',
    summary: 'Listen, refine tempo and key, and take your files anywhere.',
    detail:
      'Cadenza converts your verified score into MusicXML and MIDI, then renders real piano audio. Slow down difficult passages, transpose keys, and download all three formats.',
    points: ['Tempo control from 50% to 150%', 'Key transposition from -12 to +12 semitones', 'Download WAV, MIDI, and MusicXML'],
  },
]

const formats = [
  {
    ext: '.WAV',
    title: 'Playable Piano Audio',
    desc: 'Uncompressed stereo-ready audio rendered with realistic piano timbre — ready to listen to on any device.',
  },
  {
    ext: '.MID',
    title: 'Editable MIDI Sequence',
    desc: 'Universal note, velocity, and timing data you can drag straight into GarageBand, Logic, Ableton, or FL Studio.',
  },
  {
    ext: '.MUSICXML',
    title: 'Structured Digital Notation',
    desc: 'Open your corrected score inside MuseScore, Dorico, Sibelius, or Finale for engraving and part printing.',
  },
]

export default function HowItWorks() {
  return (
    <motion.div
      className="page how-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-gold">The Workflow</span>
          <h1>
            From printed page to <em>piano performance</em> in four clear steps.
          </h1>
          <p className="page-hero-lead">
            You don’t need any background in music technology. Here is how Cadenza reads a
            photograph of sheet music, lets you double-check uncertain notes, and turns the
            piece into real sound.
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
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease }}
            >
              <div className="journey-visual">
                <StageIllustration index={idx} />
              </div>
              <div className="journey-copy">
                <span className="eyebrow eyebrow-burgundy">{s.step}</span>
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

      {/* Export Formats on Twilight Navy */}
      <section className="section section-twilight">
        <div className="container">
          <div className="twilight-header">
            <div>
              <span className="eyebrow eyebrow-gold">Three Formats, One Session</span>
              <h2>Built to fit your musical toolkit</h2>
            </div>
            <p>
              Whether you want to listen immediately, practise slowly, or polish sheet
              layout in dedicated notation software, Cadenza exports cleanly.
            </p>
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
            <Button to="/studio" size="lg">
              Try It in the Studio →
            </Button>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
