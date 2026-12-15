import { useId } from 'react'
import type { ComponentProps } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Input.module.css'

type InputProps = ComponentProps<'input'> & {
  label?: string
  hint?: string
  error?: string
}

export function Input({ label, hint, error, id, className, ...rest }: InputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = `${inputId}-message`
  const hasMessage = Boolean(error ?? hint)

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cx(styles.input, className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={hasMessage ? messageId : undefined}
        {...rest}
      />
      {hasMessage && (
        <p id={messageId} className={error ? styles.error : styles.message}>
          {error ?? hint}
        </p>
      )}
    </div>
  )
}
