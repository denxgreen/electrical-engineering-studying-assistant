import { Navigate, useParams } from 'react-router'
import { TopicDisplay, findTopic } from '../features/courses'

export default function TopicPage() {
  const { courseId, topicId } = useParams()
  const topic = findTopic(courseId, topicId)

  if (!topic) return <Navigate to="/" replace />
  return <TopicDisplay topic={topic} />
}
