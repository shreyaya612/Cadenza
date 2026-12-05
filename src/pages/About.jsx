import { motion } from 'framer-motion'
import Button from '../components/ui/Button.jsx'

const ease = [0.16, 1, 0.3, 1]

const reasons = [
  {
    title: 'Practise passages at your own pace',
    desc: 'Slow down dense measures to 50% speed without shifting pitch, then gradually bring the piece back up to performance tempo.',
  },
  {
    title: 'Hear scores in the key you need',
    desc: 'Transpose a piano score up or down by up to an octave to match a vocalist, accompanist, or comfortable hand position.',
  },
  {
    title: 'Move smoothly into notation & DAWs',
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
    title: 'Confidence-Guided Review',
    desc: 'Highlights uncertain symbols with confidence meters so you can inspect and refine notes before conversion.',
  },
  {
    n: '03',
    title: 'Expressive Piano Synthesis',
    desc: 'Produces warm, playable piano audio paired with a real-time spectrum visualiser driven by the sound signal.',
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
      transition={{ duration: 0.3 }}
    >
      {/* Warm Ivory & Coral Asymmetrical Hero */}
      <section className="about-editorial-hero">
        <div className="container about-hero-split">
          <div className="about-hero-copy">
            <span className="eyebrow eyebrow-sienna">About Cadenza</span>
            <h1>
              Music on paper deserves to be <em>heard.</em>
            </h1>
            <p className="about-hero-lead">
              Cadenza is an interactive Optical Music Recognition studio designed to connect
              printed piano scores with expressive digital audio — giving musicians an intuitive
              way to read, verify, listen to, and reshape sheet music.
            </p>
            <div className="hero-actions">
              <Button to="/studio" variant="coral" size="lg">
                Open the Studio
              </Button>
              <Button to="/explore" variant="ghost" size="lg">
                Explore Collections
              </Button>
            </div>
          </div>

          <div className="about-hero-photo">
            <img
              src="/images/pianist-grand.jpg"
              alt="Pianist playing an acoustic grand piano with open sheet music in daylight"
            />
          </div>
        </div>
      </section>

      {/* Earth Brown Narrative Band */}
      <section className="section section-brown">
        <div className="container about-narrative">
          <div className="narrative-aside">
            <span className="eyebrow eyebrow-ivory">Why Cadenza Exists</span>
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
      </section>

      {/* Warm Ivory Reasons */}
      <section className="section section-ivory">
        <div className="container">
          <div className="editorial-section-head">
            <div>
              <span className="eyebrow eyebrow-sienna">Built Around Practice</span>
              <h2>Why musicians turn scores into sound</h2>
            </div>
          </div>

          <div className="reason-grid">
            {reasons.map((r, i) => (
              <motion.article
                key={r.title}
                className="reason-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.06, duration: 0.45, ease }}
              >
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Muted Olive Capabilities */}
      <section className="section section-olive">
        <div className="container">
          <div className="editorial-section-head light-head">
            <div>
              <span className="eyebrow eyebrow-ivory">Key Capabilities</span>
              <h2>Everything from upload to export</h2>
            </div>
          </div>

          <div className="olive-cap-grid">
            {capabilities.map((c) => (
              <article key={c.n} className="olive-cap-card">
                <span className="olive-cap-num">{c.n}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Coral-Accented Espresso CTA */}
      <section className="section-espresso-cta">
        <div className="container espresso-cta-inner">
          <div>
            <span className="eyebrow eyebrow-coral">Start Now</span>
            <h2>Bring your next score into Cadenza Studio.</h2>
            <p>Upload a sheet music image or audition a curated score in seconds.</p>
          </div>
          <Button to="/studio" variant="coral" size="lg">
            Open Cadenza Studio →
          </Button>
        </div>
      </section>
    </motion.div>
  )
}
