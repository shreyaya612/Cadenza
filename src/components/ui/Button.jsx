import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const MotionLink = (motion.create || motion)(Link)

const press = {
  whileHover: { y: -2, scale: 1.015 },
  whileTap: { scale: 0.98 },
  transition: { type: 'spring', stiffness: 420, damping: 26 },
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
  const variantClass =
    variant === 'primary'
      ? 'btn-primary'
      : variant === 'secondary'
      ? 'btn-secondary'
      : variant === 'light'
      ? 'btn-light'
      : 'btn-ghost'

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
