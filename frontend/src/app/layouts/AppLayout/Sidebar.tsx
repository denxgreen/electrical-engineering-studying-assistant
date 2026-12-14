import { CoursesMenu } from '../../../features/courses'
import { UserWindow } from '../../../features/users'
import styles from './Sidebar.module.css'

/** Figma: Sidebar = courses menu + user window. Lives in the app layer because it composes features. */
export function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <div className={styles.nav}>
        <CoursesMenu />
      </div>
      <UserWindow />
    </div>
  )
}
