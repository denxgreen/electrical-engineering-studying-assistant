import { useId, useState } from 'react'
import { useParams } from 'react-router'
import { Icon } from '../../../shared/components/Icon'
import type { Course } from '../types'
import { TopicItem } from './TopicItem'
import styles from './CourseItem.module.css'

export function CourseItem({ course }: { course: Course }) {
  const { courseId } = useParams()
  const topicsId = useId()
  const isActiveCourse = courseId === course.id
  const [isExpanded, setIsExpanded] = useState(isActiveCourse)
  // Opening one of this course's topics expands it; it then stays open until
  // the user collapses it (adjusting state during render, no effect needed).
  const [wasActive, setWasActive] = useState(isActiveCourse)
  if (isActiveCourse !== wasActive) {
    setWasActive(isActiveCourse)
    if (isActiveCourse) setIsExpanded(true)
  }

  return (
    <li>
      <button
        type="button"
        className={styles.row}
        aria-expanded={isExpanded}
        aria-controls={topicsId}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <Icon name={isExpanded ? 'chevron-down' : 'chevron-right'} />
        <span className={`${styles.name} truncate`}>{course.title}</span>
      </button>
      {isExpanded && (
        <ul id={topicsId} className={styles.topics}>
          {course.topics.map((topic) => (
            <li key={topic.id}>
              <TopicItem topic={topic} />
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}
