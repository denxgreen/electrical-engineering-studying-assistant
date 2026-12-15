import type { ComponentProps } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Button.module.css'

type ButtonProps = ComponentProps<'button'> & {
  /** Figma: Button / Type */
  variant?: 'primary' | 'secondary'
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  fullWidth = false,
  type = 'button',
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(styles.button, styles[variant], fullWidth && styles.fullWidth, className)}
      {...rest}
    />
  )
}
