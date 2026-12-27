import { ApiError } from '@/shared/lib/api'
import { useCourses } from '../hooks'
import { CourseItem } from './CourseItem'
import styles from './CoursesMenu.module.css'

function errorMessage(error: unknown) {
  return error instanceof ApiError && error.status === 403
    ? "Your account doesn't have access to courses."
    : "Couldn't load the courses."
}

export function CoursesMenu() {
  const courses = useCourses()

  return (
    <nav aria-labelledby="courses-menu-label" className={styles.menu}>
      <h2 id="courses-menu-label" className={styles.label}>
        Courses
      </h2>
      {courses.status === 'loading' && <p className="text-sm text-secondary">Loading…</p>}
      {courses.status === 'error' && (
        <p role="alert" className="text-sm text-secondary">
          {errorMessage(courses.error)}
        </p>
      )}
      {courses.status === 'success' && courses.data.length === 0 && (
        <p className="text-sm text-secondary">No courses yet.</p>
      )}
      {courses.status === 'success' && (
        <ul className={styles.list}>
          {courses.data.map((course) => (
            <CourseItem key={course.id} course={course} />
          ))}
        </ul>
      )}
    </nav>
  )
}
