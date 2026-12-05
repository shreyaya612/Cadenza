import { motion } from 'framer-motion'
import Button from '../components/ui/Button.jsx'

const ease = [0.16, 1, 0.3, 1]

const reasons = [
  {
    title: 'Practise tricky passages at your own pace',
    desc: 'Slow down dense measures to 50% speed without shifting pitch, then gradually bring the piece back up to performance tempo.',
  },
  {
    title: 'Hear arrangements in the key you need',
    desc: 'Transpose a piano score up or down by up to an octave to match a vocalist, accompanist, or comfortable hand position.',
  },
  {
    title: 'Move seamlessly into notation and DAW tools',
    desc: 'Export clean MusicXML for score editors or MIDI for virtual instruments whenever you want to arrange, re-voice, or print.',
  },
]

const capabilities = [
  {
    n: '01',
    title: 'Score Image Recognition',
    desc: 'Reads clefs, barlines, pitches, rhythms, and rests directly from PNG or JPEG sheet music images.',
  },
  {
    n: '02',
    title: 'Guided Correction Studio',
    desc: 'Highlights uncertain symbols with confidence indicators so you can inspect and refine notes before conversion.',
  },
  {
    n: '03',
    title: 'Concert Piano Synthesis',
    desc: 'Produces warm, playable piano audio with expressive timing and live spectrum feedback during playback.',
  },
  {
    n: '04',
    title: 'Multi-Format Delivery',
    desc: 'Packages every finished session as WAV audio, standard MIDI, and structured MusicXML files.',
  },
]

export default function About() {
  return (
    <motion.div
      className="page about-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Hero */}
      <section className="page-hero">
        <div className="container about-hero-split">
          <div className="about-hero-copy">
            <span className="eyebrow eyebrow-gold">About Cadenza</span>
            <h1>
              Music on paper deserves to be <em>heard.</em>
            </h1>
            <p className="page-hero-lead">
              Cadenza is an interactive Optical Music Recognition studio built to bridge
              printed piano sheet music and modern digital audio — giving musicians an
              effortless way to read, verify, hear, and reshape scores.
            </p>
            <div className="hero-actions">
              <Button to="/studio" size="lg">
                Open the Studio
              </Button>
              <Button to="/how-it-works" variant="ghost" size="lg">
                Explore the Workflow
              </Button>
            </div>
          </div>

          <div className="about-emblem" aria-hidden="true">
            <svg viewBox="0 0 340 340" className="about-emblem-svg">
              <defs>
                <linearGradient id="emblemArch" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6f162c" />
                  <stop offset="100%" stopColor="#192246" />
                </linearGradient>
                <radialGradient id="emblemSun" cx="50%" cy="42%" r="48%">
                  <stop offset="0%" stopColor="#f2da9f" stopOpacity="0.95" />
                  <stop offset="65%" stopColor="#e25445" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#6f162c" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path
                d="M34 310 L34 150 A136 136 0 0 1 306 150 L306 310 Z"
                fill="url(#emblemArch)"
                stroke="#dfba70"
                strokeOpacity="0.35"
                strokeWidth="1.5"
              />
              <circle cx="170" cy="146" r="102" fill="url(#emblemSun)" />
              {[0, 1, 2, 3, 4].map((i) => (
                <path
                  key={i}
                  d={`M54 ${146 + i * 16} Q 170 ${126 + i * 14}, 286 ${154 + i * 15}`}
                  fill="none"
                  stroke="#faf5ec"
                  strokeOpacity="0.4"
                  strokeWidth="1.3"
                />
              ))}
              <text x="86" y="206" fill="#faf5ec" fontSize="92" fontFamily="Georgia, serif">
                𝄞
              </text>
              <g fill="#f2da9f">
                <ellipse cx="212" cy="166" rx="10" ry="7" transform="rotate(-18 212 166)" />
                <rect x="220" y="122" width="2.4" height="44" />
                <ellipse cx="246" cy="154" rx="10" ry="7" transform="rotate(-18 246 154)" />
                <rect x="254" y="110" width="2.4" height="44" />
                <path d="M220 122 L256.4 110 L256.4 118 L220 130 Z" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* Problem & Purpose (Ivory) */}
      <section className="section section-ivory">
        <div className="container about-narrative">
          <div className="narrative-aside">
            <span className="eyebrow eyebrow-burgundy">Why Cadenza Exists</span>
            <h2>Unlocking the music trapped on printed pages.</h2>
          </div>

          <div className="narrative-body">
            <p>
              Countless piano pieces live only as scanned PDFs, printed books, or photos of
              handouts. If you want to hear how a passage sounds, slow down a difficult left-hand
              pattern, or transpose an accompaniment into another key, paper notation alone
              keeps you waiting.
            </p>
            <p>
              Re-typing an entire score note by note into notation software is tedious and
              error-prone. Cadenza automates the first read while keeping you in charge:
              uncertain symbols are flagged clearly so you can verify them once and immediately
              work with real audio, MIDI, and MusicXML.
            </p>
          </div>
        </div>

        <div className="container reason-grid">
          {reasons.map((r, i) => (
            <motion.article
              key={r.title}
              className="reason-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08, duration: 0.55, ease }}
            >
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Capabilities (Twilight Navy) */}
      <section className="section section-twilight">
        <div className="container">
          <div className="twilight-header">
            <div>
              <span className="eyebrow eyebrow-gold">Key Capabilities</span>
              <h2>Everything you need from upload to export</h2>
            </div>
            <p>
              Designed as a focused musical workspace where recognition, verification,
              performance controls, and file exports flow in one uninterrupted sequence.
            </p>
          </div>

          <div className="capability-grid">
            {capabilities.map((c, i) => (
              <motion.article
                key={c.n}
                className="capability-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: i * 0.07, duration: 0.55, ease }}
              >
                <span className="capability-badge">Step {c.n}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA (Cream) */}
      <section className="section section-cream">
        <div className="container">
          <div className="about-cta-band">
            <div>
              <span className="eyebrow eyebrow-burgundy">Start Now</span>
              <h2>Bring your next score into Cadenza Studio.</h2>
              <p>Upload a sheet music image or test a sample score in seconds.</p>
            </div>
            <Button to="/studio" size="lg">
              Open Cadenza Studio →
            </Button>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
