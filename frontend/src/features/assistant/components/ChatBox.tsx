import { useState } from 'react'
import { IconButton } from '../../../shared/components/IconButton'
import styles from './ChatBox.module.css'

type ChatBoxProps = {
  onSend: (content: string) => void
  disabled?: boolean
}

export function ChatBox({ onSend, disabled = false }: ChatBoxProps) {
  const [value, setValue] = useState('')
  const canSend = value.trim().length > 0 && !disabled

  function submit() {
    if (!canSend) return
    onSend(value)
    setValue('')
  }

  return (
    <form
      className={styles.box}
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
    >
      <textarea
        className={styles.input}
        rows={1}
        value={value}
        placeholder="Send a message"
        aria-label="Message"
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          // Enter sends, Shift+Enter inserts a new line.
          if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault()
            submit()
          }
        }}
      />
      <IconButton
        type="submit"
        icon="arrow-up"
        label="Send message"
        variant="primary"
        size="sm"
        disabled={!canSend}
      />
    </form>
  )
}
