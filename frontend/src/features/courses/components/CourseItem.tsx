import { useEffect, useId, useState } from 'react'
import { useParams } from 'react-router'
import { Icon } from '@/shared/components/Icon'
import type { Course } from '../types'
import { TopicItem } from './TopicItem'
import { cx } from '@/shared/lib/cx'
import styles from './CourseItem.module.css'

const STORAGE_KEY = 'expandedCourses'

function readExpanded(): Record<string, boolean> {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function CourseItem({ course }: { course: Course }) {
  const { courseId } = useParams()
  const topicsId = useId()
  const isActiveCourse = courseId === course.id
  const [isExpanded, setIsExpanded] = useState(() => readExpanded()[course.id] ?? isActiveCourse)
  // Opening one of this course's topics expands it; it then stays open until
  // the user collapses it (adjusting state during render, no effect needed).
  const [wasActive, setWasActive] = useState(isActiveCourse)
  if (isActiveCourse !== wasActive) {
    setWasActive(isActiveCourse)
    if (isActiveCourse) setIsExpanded(true)
  }

  // Remember the state so it survives a page reload.
  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readExpanded(), [course.id]: isExpanded }))
  }, [course.id, isExpanded])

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
        <span className={cx(styles.name, 'truncate')}>{course.title}</span>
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
