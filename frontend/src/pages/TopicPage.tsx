import { Navigate, useParams } from 'react-router'
import { TopicDisplay, useTopic } from '@/features/courses'

export default function TopicPage() {
  const { courseId = '', topicId = '' } = useParams()
  const topic = useTopic(courseId, topicId)

  if (topic.status === 'loading') return <p className="text-secondary">Loading…</p>
  if (topic.status === 'error') {
    return (
      <p role="alert" className="text-secondary">
        Couldn't load the topic.
      </p>
    )
  }
  if (!topic.data) return <Navigate to="/" replace />
  return <TopicDisplay topic={topic.data} />
}
