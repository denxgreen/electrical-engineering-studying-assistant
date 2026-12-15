import { useState } from 'react'
import { IconButton } from '@/shared/components/IconButton'
import type { Message as MessageType } from '../types'
import { cx } from '@/shared/lib/cx'
import styles from './Message.module.css'

export function Message({ message }: { message: MessageType }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard can be unavailable (insecure context / denied permission).
    }
  }

  if (message.role === 'user') {
    return <div className={cx(styles.message, styles.user)}>{message.content}</div>
  }

  return (
    <div className={cx(styles.message, styles.assistant)}>
      <p>{message.content}</p>
      <div className={styles.actions}>
        <IconButton
          icon={copied ? 'check' : 'copy'}
          label={copied ? 'Copied' : 'Copy message'}
          size="sm"
          iconSize={16}
          onClick={copy}
        />
      </div>
    </div>
  )
}
