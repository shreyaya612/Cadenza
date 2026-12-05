import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { omrResults, postProcess, synthesis } from '../config/results.js'
import Button from '../components/ui/Button.jsx'

const ease = [0.16, 1, 0.3, 1]

const formatMetric = (value, suffix = '') =>
  value === null || value === undefined ? 'Unavailable' : `${value}${suffix}`

const hasValue = (value) => value !== null && value !== undefined

const SESSION_KEY = 'cadenza_last_session'

export default function Results() {
  const [userSession, setUserSession] = useState(null)

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY)
      if (raw) setUserSession(JSON.parse(raw))
    } catch {
      setUserSession(null)
    }
  }, [])

  const hasOmrBenchmarks = omrResults.some((r) => hasValue(r.ser) || hasValue(r.seqErr))
  const hasAudioBenchmarks =
    hasValue(synthesis.mosFlat) ||
    hasValue(synthesis.mosExpressive) ||
    hasValue(synthesis.onsetErrMs) ||
    hasValue(synthesis.velocityDev)

  const noteMetrics = [
    {
      label: 'Precision',
      value: formatMetric(postProcess.precision, '%'),
      available: hasValue(postProcess.precision),
      raw: postProcess.precision,
      explain: 'Share of recognised notes that match the actual printed score.',
    },
    {
      label: 'Recall',
      value: formatMetric(postProcess.recall, '%'),
      available: hasValue(postProcess.recall),
      raw: postProcess.recall,
      explain: 'Share of all printed notes that the model successfully finds.',
    },
    {
      label: 'F1 Score',
      value: formatMetric(postProcess.f1, '%'),
      available: hasValue(postProcess.f1),
      raw: postProcess.f1,
      explain: 'Balanced score combining precision and recall into one reliability gauge.',
    },
  ]

  return (
    <motion.div
      className="page results-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-gold">Technical Documentation / Evaluation</span>
          <h1>
            Model benchmarks across <em>recognition</em> and <em>synthesis.</em>
          </h1>
          <p className="page-hero-lead">
            Technical evaluation reference documenting Optical Music Recognition accuracy,
            audio synthesis listening scores, and your local Studio conversion summary.
          </p>
        </div>
      </section>

      {/* SECTION 1: MODEL EVALUATION — SYMBOL & NOTE ACCURACY (IVORY) */}
      <section className="section section-ivory">
        <div className="container">
          <div className="section-split-head">
            <div>
              <span className="eyebrow eyebrow-burgundy">01 / Model Evaluation</span>
              <h2>Optical Music Recognition Accuracy</h2>
            </div>
            <span className={'status-pill ' + (hasOmrBenchmarks ? 'is-ready' : 'is-pending')}>
              {hasOmrBenchmarks ? 'Measured Benchmark Data' : 'Evaluation Pending'}
            </span>
          </div>

          <div className="metric-trio">
            {noteMetrics.map((m, i) => (
              <motion.article
                key={m.label}
                className="eval-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5, ease }}
              >
                <div className="eval-card-head">
                  <span className="eval-label">{m.label}</span>
                  <span className={'eval-badge ' + (m.available ? 'ready' : 'pending')}>
                    {m.available ? 'Measured' : 'Not yet run'}
                  </span>
                </div>
                <strong className={'eval-value ' + (!m.available ? 'is-muted' : '')}>
                  {m.value}
                </strong>
                <div className="eval-bar" aria-hidden="true">
                  <span style={{ width: m.available ? `${Math.min(100, Number(m.raw))}%` : '0%' }} />
                </div>
                <p>{m.explain}</p>
              </motion.article>
            ))}
          </div>

          {/* Model Comparison Visual + Table */}
          <div className="comparison-panel">
            <div className="comparison-header">
              <div>
                <h3>Architecture Comparison</h3>
                <p>
                  <strong>Symbol Error Rate (SER)</strong> measures individual symbol
                  mistakes; <strong>Sequence Error Rate</strong> measures how often an
                  entire line of notation contains an error. Lower is better.
                </p>
              </div>
            </div>

            <div className="comparison-layout">
              <div className="comparison-chart">
                {omrResults.map((row) => (
                  <div key={row.model} className="chart-bar-group">
                    <div className="chart-bar-meta">
                      <span>{row.model}</span>
                      <span className="chart-bar-val">
                        {hasValue(row.ser) ? `SER ${row.ser}%` : 'SER unavailable'}
                      </span>
                    </div>
                    <div className="chart-track" aria-hidden="true">
                      <div
                        className="chart-fill chart-fill-coral"
                        style={{ width: hasValue(row.ser) ? `${Math.min(100, row.ser)}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
                {!hasOmrBenchmarks && (
                  <p className="chart-empty-note">
                    Benchmark chart bars will render automatically once evaluation outputs
                    are supplied in <code>src/config/results.js</code>. No estimated or
                    synthetic numbers are shown.
                  </p>
                )}
              </div>

              <div className="editorial-table-wrap">
                <table className="editorial-table">
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>Symbol Error Rate</th>
                      <th>Sequence Error Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {omrResults.map((row, idx) => (
                      <tr key={row.model}>
                        <td>
                          <span className="table-num">0{idx + 1}</span>
                          {row.model}
                        </td>
                        <td>{formatMetric(row.ser, '%')}</td>
                        <td>{formatMetric(row.seqErr, '%')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: AUDIO QUALITY EVALUATION (TWILIGHT NAVY) */}
      <section className="section section-twilight">
        <div className="container">
          <div className="section-split-head section-split-light">
            <div>
              <span className="eyebrow eyebrow-gold">02 / Audio Quality Evaluation</span>
              <h2>Listening &amp; Expressive Rendering</h2>
            </div>
            <span className={'status-pill ' + (hasAudioBenchmarks ? 'is-ready' : 'is-pending-dark')}>
              {hasAudioBenchmarks ? 'Listening Study Recorded' : 'Listening Study Pending'}
            </span>
          </div>

          <div className="audio-eval-grid">
            <article className="audio-eval-card">
              <span className="audio-eval-tag">Mean Opinion Score (1–5)</span>
              <h3>Baseline Soundfont Playback</h3>
              <strong className="audio-eval-num">
                {hasValue(synthesis.mosFlat) ? `${synthesis.mosFlat} / 5` : 'Unavailable'}
              </strong>
              <p>
                Listener naturalness rating for unshaped soundfont playback with uniform
                note timing and fixed velocity.
              </p>
            </article>

            <article className="audio-eval-card is-highlighted">
              <span className="audio-eval-tag">Mean Opinion Score (1–5)</span>
              <h3>Expressive Piano Rendering</h3>
              <strong className="audio-eval-num">
                {hasValue(synthesis.mosExpressive) ? `${synthesis.mosExpressive} / 5` : 'Unavailable'}
              </strong>
              <p>
                Listener naturalness rating after expressive timing and dynamic phrasing
                are applied to the piano performance.
              </p>
            </article>

            <article className="audio-eval-card">
              <span className="audio-eval-tag">Timing &amp; Dynamics</span>
              <h3>Acoustic Fidelity Checks</h3>
              <div className="fidelity-list">
                <div>
                  <span>Mean Onset Error</span>
                  <b>{hasValue(synthesis.onsetErrMs) ? `${synthesis.onsetErrMs} ms` : 'Unavailable'}</b>
                </div>
                <div>
                  <span>Velocity Deviation</span>
                  <b>{hasValue(synthesis.velocityDev) ? `${synthesis.velocityDev}` : 'Unavailable'}</b>
                </div>
              </div>
              <p>
                Measures how closely synthesised note starts and dynamic strength align
                with reference performances.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 3: USER CONVERSION & AUDIO PLAYBACK INFO (CREAM) */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-split-head">
            <div>
              <span className="eyebrow eyebrow-burgundy">03 / Individual Conversion Summary</span>
              <h2>Your Latest Studio Session</h2>
            </div>
            <Button to="/studio" size="sm">
              Open Studio
            </Button>
          </div>

          {userSession ? (
            <div className="session-summary-card">
              <div className="session-stat">
                <span>Score File</span>
                <strong>{userSession.fileName || 'Uploaded Score'}</strong>
              </div>
              <div className="session-stat">
                <span>Recognised Symbols</span>
                <strong>{userSession.tokenCount ?? '—'}</strong>
              </div>
              <div className="session-stat">
                <span>Flagged / Corrected</span>
                <strong>
                  {userSession.flaggedCount ?? 0} flagged · {userSession.editedCount ?? 0} edited
                </strong>
              </div>
              <div className="session-stat">
                <span>Playback Settings</span>
                <strong>
                  {userSession.tempo ?? 100}% tempo ·{' '}
                  {userSession.transpose > 0
                    ? `+${userSession.transpose}`
                    : userSession.transpose ?? 0}{' '}
                  st
                </strong>
              </div>
            </div>
          ) : (
            <div className="session-empty-card">
              <div>
                <h3>No score converted in this browser session yet</h3>
                <p>
                  Process a sheet music image in the Studio to inspect your personal symbol
                  counts, flagged corrections, and rendered audio settings here — kept
                  separate from model benchmarks.
                </p>
              </div>
              <Button to="/studio">Convert a Score →</Button>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  )
}
