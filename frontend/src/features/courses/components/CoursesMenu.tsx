import { getCourses } from '../data'
import { CourseItem } from './CourseItem'
import styles from './CoursesMenu.module.css'

export function CoursesMenu() {
  return (
    <nav aria-labelledby="courses-menu-label" className={styles.menu}>
      <h2 id="courses-menu-label" className={styles.label}>
        Courses
      </h2>
      <ul className={styles.list}>
        {getCourses().map((course) => (
          <CourseItem key={course.id} course={course} />
        ))}
      </ul>
    </nav>
  )
}
