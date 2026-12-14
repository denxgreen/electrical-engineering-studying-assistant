import type { ComponentProps } from 'react'
import { Icon } from '../Icon'
import type { IconName } from '../Icon'
import styles from './IconButton.module.css'

type IconButtonProps = Omit<ComponentProps<'button'>, 'children' | 'aria-label'> & {
  icon: IconName
  /** Accessible name: icon buttons have no visible text. */
  label: string
  variant?: 'primary' | 'ghost'
  size?: 'sm' | 'md'
  iconSize?: number
}

export function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  iconSize = 18,
  type = 'button',
  className,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={[styles.iconButton, styles[variant], styles[size], className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <Icon name={icon} size={iconSize} />
    </button>
  )
}
