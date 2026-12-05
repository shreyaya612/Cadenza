import { motion } from 'framer-motion'
import Button from '../components/ui/Button.jsx'
import MusicalLandscape from '../components/ui/MusicalLandscape.jsx'

const ease = [0.16, 1, 0.3, 1]

const movements = [
  {
    n: '01',
    title: 'Capture the Score',
    desc: 'Upload a clear scan or photograph of printed piano sheet music in PNG or JPEG format.',
  },
  {
    n: '02',
    title: 'Verify & Refine',
    desc: 'Inspect recognised symbols alongside your score image. Low-confidence notes are highlighted for effortless review.',
  },
  {
    n: '03',
    title: 'Shape the Performance',
    desc: 'Listen to your piece rendered through a concert piano soundfont, and adjust tempo or key in real time.',
  },
  {
    n: '04',
    title: 'Export Everything',
    desc: 'Download playable WAV audio, editable MIDI sequences, and engraved-ready MusicXML notation.',
  },
]

const capabilities = [
  {
    badge: 'Precision Review',
    title: 'Confidence-Guided Editing',
    desc: 'Uncertain recognitions are surfaced individually with confidence scores so you refine only what needs attention.',
  },
  {
    badge: 'Expression',
    title: 'True Tempo & Key Control',
    desc: 'Scale playback between 50% and 150% or transpose across ±12 semitones with real re-rendered MIDI and audio.',
  },
  {
    badge: 'Live Acoustics',
    title: 'Audio-Reactive Spectrum',
    desc: 'A Web Audio spectrum visualiser responds directly to the real frequency and amplitude of the rendered piano signal.',
  },
  {
    badge: 'Interoperability',
    title: 'Three Studio Formats',
    desc: 'Take your score anywhere with synchronised .mid, .wav, and .musicxml exports ready for DAWs or notation suites.',
  },
]

const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
}

const SCORE_NOTES = [
  { x: 64, y: 84, stem: -32 },
  { x: 108, y: 76, stem: -32 },
  { x: 152, y: 68, stem: -32 },
  { x: 196, y: 76, stem: -32 },
  { x: 244, y: 92, stem: -32 },
  { x: 288, y: 84, stem: -32 },
  { x: 332, y: 60, stem: 30 },
  { x: 376, y: 68, stem: -32 },
]

export default function Home() {
  return (
    <motion.div
      className="page home-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* 1. CINEMATIC MUSICAL FANTASY HERO */}
      <section className="fantasy-hero">
        <MusicalLandscape />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="container fantasy-hero-inner">
          <motion.div
            className="hero-editorial"
            variants={heroContainer}
            initial="hidden"
            animate="show"
          >
            <motion.span className="eyebrow eyebrow-light" variants={rise}>
              <span className="eyebrow-dot" /> Optical Music Recognition Studio
            </motion.span>

            <motion.h1 variants={rise}>
              Where printed scores <em>awaken</em> into playable sound.
            </motion.h1>

            <motion.p className="hero-lead" variants={rise}>
              Cadenza transforms images of piano sheet music into verified notation,
              expressive piano audio, and editable digital formats — guided step by step.
            </motion.p>

            <motion.div className="hero-actions" variants={rise}>
              <Button to="/studio" size="lg">
                Start Creating in Studio
              </Button>
              <Button to="/how-it-works" variant="ghost" size="lg">
                Explore How It Works
              </Button>
            </motion.div>
          </motion.div>

          {/* Architectural Score-to-Music Card */}
          <motion.div
            className="hero-showcase"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.85, ease }}
          >
            <div className="showcase-col">
              <div className="showcase-head">
                <span className="showcase-tag">01 / INPUT SCORE</span>
                <span className="showcase-mono">sheet_page.png</span>
              </div>
              <svg viewBox="0 0 430 132" className="showcase-staff-svg" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={i}
                    x1="20"
                    x2="410"
                    y1={40 + i * 13}
                    y2={40 + i * 13}
                    stroke="#c4bfe6"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                  />
                ))}
                <text x="26" y="88" fill="#dfba70" fontSize="54" fontFamily="Georgia, serif">
                  𝄞
                </text>
                {SCORE_NOTES.map((n, idx) => (
                  <g key={idx}>
                    <ellipse
                      cx={n.x}
                      cy={n.y}
                      rx="7"
                      ry="5"
                      transform={`rotate(-18 ${n.x} ${n.y})`}
                      fill={idx === 2 || idx === 6 ? '#f27263' : '#faf5ec'}
                    />
                    <line
                      x1={n.stem < 0 ? n.x + 6 : n.x - 6}
                      y1={n.y}
                      x2={n.stem < 0 ? n.x + 6 : n.x - 6}
                      y2={n.y + n.stem}
                      stroke={idx === 2 || idx === 6 ? '#f27263' : '#faf5ec'}
                      strokeWidth="1.5"
                    />
                  </g>
                ))}
              </svg>
            </div>

            <div className="showcase-bridge" aria-hidden="true">
              <span className="bridge-line" />
              <span className="bridge-pill">OMR → MusicXML → Piano</span>
              <span className="bridge-line" />
            </div>

            <div className="showcase-col">
              <div className="showcase-head">
                <span className="showcase-tag">02 / STUDIO OUTPUTS</span>
                <span className="showcase-mono">.musicxml · .mid · .wav</span>
              </div>
              <div className="showcase-output-pills">
                <div className="output-pill">
                  <strong>MusicXML</strong>
                  <span>Verified notation</span>
                </div>
                <div className="output-pill">
                  <strong>MIDI</strong>
                  <span>Tempo &amp; key ready</span>
                </div>
                <div className="output-pill accent">
                  <strong>WAV Audio</strong>
                  <span>Grand piano render</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. WARM IVORY STORYTELLING SECTION — FOUR MOVEMENTS */}
      <section className="section section-ivory">
        <div className="container">
          <motion.div
            className="section-heading section-heading-dark"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, ease }}
          >
            <span className="eyebrow eyebrow-burgundy">The Journey</span>
            <h2>From silent paper to living resonance</h2>
            <p>
              Four deliberate stages keep musicians in command — turning printed notation
              into accurate sound without black-box guesswork.
            </p>
          </motion.div>

          <div className="movement-grid">
            {movements.map((item, idx) => (
              <motion.article
                key={item.n}
                className="movement-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease }}
              >
                <div className="movement-top">
                  <span className="movement-num">{item.n}</span>
                  <span className="movement-rule" aria-hidden="true" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MIDNIGHT & BURGUNDY FEATURE SECTION */}
      <section className="section section-twilight">
        <div className="container">
          <div className="twilight-header">
            <div>
              <span className="eyebrow eyebrow-gold">Designed for Precision</span>
              <h2>Built like an instrument, not an experiment</h2>
            </div>
            <p>
              Every control in Cadenza is designed around musical clarity — from inspecting
              uncertain pitches to sculpting tempo and transposition.
            </p>
          </div>

          <div className="capability-grid">
            {capabilities.map((cap, idx) => (
              <motion.article
                key={cap.title}
                className="capability-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.07, ease }}
              >
                <span className="capability-badge">{cap.badge}</span>
                <h3>{cap.title}</h3>
                <p>{cap.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CREAM FINALE CTA WITH SUBTLE PIANO DETAIL */}
      <section className="section section-cream">
        <div className="container">
          <motion.div
            className="finale-banner"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease }}
          >
            <div className="finale-copy">
              <span className="eyebrow eyebrow-gold">Open the Workspace</span>
              <h2>Ready to hear the score on your desk?</h2>
              <p>
                Step into the Studio with a sheet music image or explore a built-in piano
                score to test review, tempo, transposition, and downloads.
              </p>
              <div className="finale-actions">
                <Button to="/studio" size="lg">
                  Open Cadenza Studio
                </Button>
                <Button to="/explore" variant="ghost" size="lg">
                  Explore Music
                </Button>
              </div>
            </div>

            <div className="finale-keys" aria-hidden="true">
              {Array.from({ length: 10 }).map((_, i) => (
                <span key={i} className="fk-white">
                  {[0, 1, 3, 4, 5, 7, 8].includes(i) && <i className="fk-black" />}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
