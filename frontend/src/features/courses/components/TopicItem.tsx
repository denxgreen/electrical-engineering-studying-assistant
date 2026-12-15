import { NavLink } from 'react-router'
import type { Topic } from '../types'
import { cx } from '@/shared/lib/cx'
import styles from './TopicItem.module.css'

export function TopicItem({ topic }: { topic: Topic }) {
  return (
    <NavLink to={`/courses/${topic.courseId}/topics/${topic.id}`} className={styles.topic}>
      <span className={cx(styles.title, 'truncate')}>
        {topic.title}
      </span>
    </NavLink>
  )
}
