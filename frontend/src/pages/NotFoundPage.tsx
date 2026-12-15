import { Link } from 'react-router'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <main className={`container stack ${styles.page}`}>
      <h1 className="title-page">Page not found</h1>
      <Link to="/">Back to home</Link>
    </main>
  )
}
