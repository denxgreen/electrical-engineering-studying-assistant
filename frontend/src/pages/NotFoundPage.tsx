import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <main className="container stack" style={{ paddingBlock: 'var(--space-16)' }}>
      <h1 className="title-page">Page not found</h1>
      <Link to="/">Back to home</Link>
    </main>
  )
}
