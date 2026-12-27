import type { Topic } from '../types'
import styles from './TopicDisplay.module.css'

export function TopicDisplay({ topic }: { topic: Topic }) {
  return (
    <article className={styles.display} aria-labelledby="topic-title">
      <div className={styles.content}>
        <h1 id="topic-title" className={styles.title}>
          {topic.title}
        </h1>
        <p className={styles.text}>{topic.content}</p>
      </div>
    </article>
  )
}
