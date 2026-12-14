import { useEffect, useRef } from 'react'
import { Logo } from '../../../shared/components/Logo'
import { useChat } from '../useChat'
import { ChatBox } from './ChatBox'
import { Message } from './Message'
import styles from './ChatWindow.module.css'

/** Figma: Chat Window (isEmpty is derived from the message count). */
export function ChatWindow({ topicId }: { topicId: string }) {
  const { messages, isReplying, send } = useChat(topicId)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [messages.length, isReplying])

  return (
    <section className={styles.window} aria-label="Assistant chat">
      {messages.length === 0 ? (
        <div className={styles.empty}>
          <Logo />
          <p className={styles.emptyText}>How can I help you?</p>
        </div>
      ) : (
        <div ref={listRef} className={styles.messages} role="log" aria-live="polite">
          {messages.map((message) => (
            <Message key={message.id} message={message} />
          ))}
          {isReplying && (
            <p className={styles.status} role="status">
              Assistant is thinking…
            </p>
          )}
        </div>
      )}
      <ChatBox onSend={send} disabled={isReplying} />
    </section>
  )
}
