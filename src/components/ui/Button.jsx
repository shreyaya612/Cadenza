import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const MotionLink = (motion.create || motion)(Link)

const press = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.985 },
  transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
}

const VARIANT_MAP = {
  primary: 'btn-coral',
  coral: 'btn-coral',
  espresso: 'btn-espresso',
  ivory: 'btn-ivory',
  'outline-ivory': 'btn-outline-ivory',
  ghost: 'btn-ghost',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  type = 'button',
  to,
  className = '',
  ariaLabel,
}) {
  const variantClass = VARIANT_MAP[variant] || 'btn-coral'
  const sizeClass = size === 'sm' ? 'btn-sm' : size === 'lg' ? 'btn-lg' : ''
  const fullClass = ['btn', variantClass, sizeClass, className].filter(Boolean).join(' ')

  if (to) {
    return (
      <MotionLink to={to} className={fullClass} aria-label={ariaLabel} {...press}>
        {children}
      </MotionLink>
    )
  }

  return (
    <motion.button
      type={type}
      className={fullClass}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      {...(disabled ? {} : press)}
    >
      {children}
    </motion.button>
  )
}
