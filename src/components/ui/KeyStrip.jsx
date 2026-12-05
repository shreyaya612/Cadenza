import { motion } from 'framer-motion'

// Piano keys with text laid over them (the "PLAYLIST in keys" inspo).
export default function KeyStrip({ text = '', whiteKeyCount = 14, large = false }) {
  const hasBlackAfter = (i) => [0, 1, 3, 4, 5].includes(i % 7)

  return (
    <div className={'key-strip' + (large ? ' large' : '')}>
      {Array.from({ length: whiteKeyCount }).map((_, i) => (
        <span key={i} style={{ display: 'flex', alignItems: 'flex-end', height: '100%' }}>
          <motion.span
            className="key"
            initial={{ scaleY: 0.2, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            whileHover={{ scaleY: 0.9 }}
            transition={{ delay: i * 0.035, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top', height: '100%' }}
          />
          {hasBlackAfter(i) && i !== whiteKeyCount - 1 && (
            <motion.span
              className="key black"
              initial={{ scaleY: 0.2, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              whileHover={{ scaleY: 0.9 }}
              transition={{ delay: i * 0.035 + 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'top' }}
            />
          )}
        </span>
      ))}
      {text && <span className="key-strip-label">{text}</span>}
    </div>
  )
}