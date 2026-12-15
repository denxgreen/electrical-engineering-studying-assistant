import type { Topic, TopicBlock } from '../types'
import { cx } from '@/shared/lib/cx'
import styles from './TopicDisplay.module.css'

function Block({ block }: { block: TopicBlock }) {
  switch (block.type) {
    case 'text':
      return <p>{block.text}</p>
    case 'formula':
      return <p className={cx(styles.formula, 'text-code')}>{block.text}</p>
    case 'list':
      return (
        <ul className={styles.list}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
  }
}

export function TopicDisplay({ topic }: { topic: Topic }) {
  return (
    <article className={styles.display} aria-labelledby="topic-title">
      <div className={styles.content}>
        <h1 id="topic-title" className={styles.title}>
          {topic.title}
        </h1>
        <p className={styles.subheading}>{topic.subheading}</p>
        {topic.blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>
    </article>
  )
}
