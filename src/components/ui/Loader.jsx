// Animated equalizer bars + step-by-step progress stages for pipeline execution.
export default function Loader({ label = 'Working on it…', stages = [], currentStage = 0 }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <div className="loader-bars" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.09}s` }} />
        ))}
      </div>
      <p className="loader-title">{label}</p>
      {stages.length > 0 && (
        <ol className="loader-stages">
          {stages.map((stage, idx) => {
            const state = idx < currentStage ? 'done' : idx === currentStage ? 'active' : 'pending'
            return (
              <li key={stage} className={`loader-stage ${state}`}>
                <span className="loader-stage-dot" aria-hidden="true">
                  {state === 'done' ? '✓' : idx + 1}
                </span>
                <span>{stage}</span>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}
