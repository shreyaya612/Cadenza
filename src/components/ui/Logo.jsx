import { motion } from 'framer-motion'

// 7 white piano keys spelling CADENZA with subtle burgundy & gold accenting.
const LETTERS = 'CADENZA'.split('')
const BLACK_AFTER = [0, 1, 3, 4, 5]

export default function Logo({ compact = false }) {
  return (
    <div className={'logo' + (compact ? ' logo-compact' : '')} aria-label="Cadenza">
      {LETTERS.map((l, i) => (
        <motion.span
          key={i}
          className="logo-key"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: 2 }}
          whileTap={{ y: 4 }}
          transition={{ delay: i * 0.04, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="logo-letter">{l}</span>
        </motion.span>
      ))}
      {BLACK_AFTER.map((i) => (
        <span
          key={'b' + i}
          className="logo-black"
          style={{
            left: `calc(${i + 1} * (var(--lk-w) + var(--lk-gap)) - var(--lk-gap) / 2 - var(--lk-bw) / 2)`,
          }}
        />
      ))}
    </div>
  )
}
