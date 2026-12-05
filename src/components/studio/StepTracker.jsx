import { motion } from 'framer-motion'

const STEPS = [
  { label: 'Upload', desc: 'Score image' },
  { label: 'Review', desc: 'Verify notes' },
  { label: 'Studio', desc: 'Tempo & key' },
  { label: 'Export', desc: 'Download files' },
]

export default function StepTracker({ currentStep, onNavigate, disabled = false }) {
  return (
    <nav className="step-tracker" aria-label="Studio workflow steps">
      {STEPS.map((item, i) => {
        const done = i < currentStep
        const active = i === currentStep
        const clickable = done && !disabled && typeof onNavigate === 'function'

        return (
          <div key={item.label} className="step-seg">
            <button
              type="button"
              className={
                'step-node' +
                (active ? ' active' : '') +
                (done ? ' done' : '') +
                (clickable ? ' clickable' : '')
              }
              onClick={() => clickable && onNavigate(i)}
              disabled={!clickable}
              aria-current={active ? 'step' : undefined}
              aria-label={`Step ${i + 1}: ${item.label} (${item.desc})`}
            >
              <motion.span
                className="step-dot"
                animate={{ scale: active ? 1.08 : 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              >
                {done ? '✓' : i + 1}
              </motion.span>
              <span className="step-text">
                <span className="step-label">{item.label}</span>
                <span className="step-sub">{item.desc}</span>
              </span>
            </button>

            {i < STEPS.length - 1 && (
              <div className="step-line" aria-hidden="true">
                <motion.span
                  className="step-line-fill"
                  initial={false}
                  animate={{ scaleX: done ? 1 : 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}
