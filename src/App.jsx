import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import NavBar from './components/layout/NavBar.jsx'
import Footer from './components/layout/Footer.jsx'
import Ambient from './components/ui/Ambient.jsx'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import Studio from './pages/Studio.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Results from './pages/Results.jsx'
import About from './pages/About.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Ambient />
        <ScrollToTop />
        <NavBar />
        <main className="app-main" id="main-content">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/studio" element={<Studio />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/about" element={<About />} />
              <Route path="/evaluation" element={<Results />} />
              <Route path="/results" element={<Results />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
