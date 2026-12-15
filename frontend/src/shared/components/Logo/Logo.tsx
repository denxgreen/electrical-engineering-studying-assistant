import commandIcon from './command.svg'
import { cx } from '@/shared/lib/cx'
import styles from './Logo.module.css'

/** Figma: Logo (command icon + "persedio" wordmark). */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx(styles.logo, className)}>
      <img src={commandIcon} alt="" width={32} height={32} className={styles.icon} />
      <span className={styles.wordmark}>persedio</span>
    </span>
  )
}
