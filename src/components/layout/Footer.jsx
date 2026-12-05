import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand-group">
          <Link to="/" className="footer-brand">
            <span className="footer-clef" aria-hidden="true">𝄞</span>
            Cadenza
          </Link>
          <p className="footer-tagline">
            From printed piano sheet music to expressive digital audio, MIDI, and MusicXML.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <div className="footer-col">
            <span className="footer-col-title">Discover</span>
            <Link to="/">Home</Link>
            <Link to="/explore">Explore Music</Link>
            <Link to="/studio">Studio</Link>
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Learn</span>
            <Link to="/how-it-works">How It Works</Link>
            <Link to="/about">About</Link>
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Documentation</span>
            <Link to="/evaluation">Technical Evaluation</Link>
          </div>
        </nav>
      </div>

      <div className="container footer-bottom">
        <span>Cadenza Optical Music Recognition &amp; Audio Studio</span>
        <span className="footer-formats">PNG / JPG → MusicXML · MIDI · WAV</span>
      </div>
    </footer>
  )
}
