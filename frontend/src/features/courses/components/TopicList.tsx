import { useTopics } from '../hooks'
import { TopicItem } from './TopicItem'
import styles from './CourseItem.module.css'

export function TopicList({ id, courseId }: { id: string; courseId: number }) {
  const topics = useTopics(courseId)

  return (
    <ul id={id} className={styles.topics}>
      {topics.status === 'loading' && <li className="text-sm text-secondary">Loading…</li>}
      {topics.status === 'error' && (
        <li role="alert" className="text-sm text-secondary">
          Couldn't load the topics.
        </li>
      )}
      {topics.status === 'success' && topics.data.length === 0 && (
        <li className="text-sm text-secondary">No topics yet.</li>
      )}
      {topics.status === 'success' &&
        topics.data.map((topic) => (
          <li key={topic.id}>
            <TopicItem topic={topic} />
          </li>
        ))}
    </ul>
  )
}
