import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import { EXPLORE_SCORES } from '../config/exploreCatalog.js'

const ease = [0.16, 1, 0.3, 1]

const steps = [
  {
    n: '01',
    title: 'Upload your score',
    desc: 'Drop a clear PNG or JPEG scan or photograph of printed piano sheet music.',
  },
  {
    n: '02',
    title: 'Review uncertain symbols',
    desc: 'Inspect confidence scores beside your score image and refine any flagged note.',
  },
  {
    n: '03',
    title: 'Shape tempo & key',
    desc: 'Slow playback from 50% to 150% or transpose ±12 semitones with live piano audio.',
  },
  {
    n: '04',
    title: 'Export three formats',
    desc: 'Download playable WAV audio, editable MIDI sequences, and engraved MusicXML.',
  },
]

const featuredScores = [EXPLORE_SCORES[0], EXPLORE_SCORES[2], EXPLORE_SCORES[4]].filter(Boolean)

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
}

export default function Home() {
  return (
    <motion.div
      className="page home-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* 1. BOLD CORAL-RED EDITORIAL HERO */}
      <section className="hero-coral">
        <div className="container hero-coral-grid">
          <motion.div
            className="hero-coral-copy"
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.08 }}
          >
            <motion.span className="eyebrow eyebrow-ivory" variants={rise}>
              Optical Music Recognition · Piano Studio
            </motion.span>
            <motion.h1 variants={rise}>
              Play every <em>printed</em> score.
            </motion.h1>
            <motion.p className="hero-coral-lead" variants={rise}>
              Upload a photograph of sheet music, verify uncertain notes in seconds, and
              listen to an expressive piano performance you can reshape and download.
            </motion.p>
            <motion.div className="hero-actions" variants={rise}>
              <Button to="/studio" variant="espresso" size="lg">
                Open the Studio
              </Button>
              <Button to="/explore" variant="outline-ivory" size="lg">
                Explore Music
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-coral-media"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.75, ease }}
          >
            <img
              src="/images/hero-instrument.jpg"
              alt="Walnut and coral-red keyboard instrument holding a printed piano score"
              className="hero-product-img"
            />
          </motion.div>
        </div>
      </section>

      {/* 2. LARGE PHOTOGRAPHIC MUSIC EXPERIENCE + CONTRASTING IVORY PANEL */}
      <section className="section-photo-story">
        <div className="container photo-story-wrap">
          <div className="photo-story-frame">
            <img
              src="/images/pianist-score.jpg"
              alt="Pianist hands playing keys beneath open sheet music in warm daylight"
            />
          </div>

          <motion.aside
            className="photo-story-panel"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease }}
          >
            <span className="eyebrow eyebrow-sienna">Notation Meets Sound</span>
            <h2>From ink on paper to an instrument in your browser.</h2>
            <p>
              Whether you are learning an unfamiliar piece, checking a left-hand harmony, or
              transposing an accompaniment for rehearsal, Cadenza bridges the gap between
              printed staves and real acoustic playback.
            </p>
            <div className="panel-links">
              <Button to="/how-it-works" variant="coral">
                See How It Works
              </Button>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* 3. ASYMMETRICAL PRODUCT PRESENTATION ON WARM EARTH BROWN */}
      <section className="section-brown-feature">
        <div className="container brown-feature-grid">
          <motion.div
            className="brown-feature-media"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease }}
          >
            <img
              src="/images/piano-craft.jpg"
              alt="Acoustic piano hammers, bronze strings, and sheet music manuscript"
            />
          </motion.div>

          <motion.div
            className="brown-feature-copy"
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease }}
          >
            <span className="eyebrow eyebrow-ivory">Built for Musicians</span>
            <h2>Precision review, expressive synthesis.</h2>
            <p>
              Instead of treating recognition as an uneditable black box, Cadenza highlights
              symbols with low confidence alongside your original page. Fix a single note,
              shift the tempo or key, and watch the live spectrum react to the real audio.
            </p>
            <ul className="brown-feature-list">
              <li>Confidence meters &amp; symbol correction before MIDI export</li>
              <li>Real-time Web Audio spectrum tied to the rendered WAV signal</li>
              <li>Tempo scaling (50–150%) &amp; transposition (±12 semitones)</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 4. HOW CADENZA WORKS ON WARM IVORY */}
      <section className="section section-ivory">
        <div className="container">
          <div className="editorial-section-head">
            <div>
              <span className="eyebrow eyebrow-sienna">The Workflow</span>
              <h2>Four deliberate steps</h2>
            </div>
            <Link to="/how-it-works" className="editorial-inline-link">
              Read detailed walkthrough →
            </Link>
          </div>

          <div className="editorial-steps-grid">
            {steps.map((step) => (
              <article key={step.n} className="editorial-step-col">
                <span className="editorial-step-num">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXPLORE MUSIC PREVIEW ON MUTED OLIVE */}
      <section className="section section-olive">
        <div className="container">
          <div className="editorial-section-head light-head">
            <div>
              <span className="eyebrow eyebrow-ivory">Curated Repertoire</span>
              <h2>Start with a piece from Explore</h2>
            </div>
            <Link to="/explore" className="editorial-inline-link light-link">
              Browse full collection →
            </Link>
          </div>

          <div className="olive-preview-grid">
            {featuredScores.map((item) => (
              <article key={item.id} className="olive-score-tile">
                <div className="olive-tile-meta">
                  <span>{item.category}</span>
                  <span>
                    {item.keySignature} · {item.meter}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p className="olive-tile-composer">{item.composer}</p>
                <p className="olive-tile-desc">{item.description}</p>
                <Link
                  to="/studio"
                  state={{ sampleId: item.id }}
                  className="olive-tile-action"
                >
                  Open in Studio →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ESPRESSO & CORAL STUDIO CTA */}
      <section className="section-espresso-cta">
        <div className="container espresso-cta-inner">
          <div>
            <span className="eyebrow eyebrow-coral">Cadenza Studio</span>
            <h2>Ready to hear your sheet music?</h2>
            <p>
              Upload your own PNG or JPG score, or open a curated piece and export MIDI,
              WAV, and MusicXML in minutes.
            </p>
          </div>
          <Button to="/studio" variant="coral" size="lg">
            Launch Piano Studio →
          </Button>
        </div>
      </section>
    </motion.div>
  )
}
