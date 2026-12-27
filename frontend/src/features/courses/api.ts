import { ApiError, apiFetch } from '@/shared/lib/api'
import type { Course, Topic } from './types'

// The backend doesn't include the course id in a topic, so it's added here.
type TopicResponse = Omit<Topic, 'courseId'>

export function fetchCourses(): Promise<Course[]> {
  return apiFetch<Course[]>('/courses/')
}

export async function fetchTopics(courseId: number): Promise<Topic[]> {
  try {
    const topics = await apiFetch<TopicResponse[]>(`/courses/${courseId}/topics/`)
    return topics.map((topic) => ({ ...topic, courseId }))
  } catch (error) {
    // The backend answers 404 for a course that has no topics yet.
    if (error instanceof ApiError && error.status === 404) return []
    throw error
  }
}

/** Ids come from the URL, so they may be invalid. Returns null if there is no such topic. */
export async function fetchTopic(courseId: string, topicId: string): Promise<Topic | null> {
  try {
    const topic = await apiFetch<TopicResponse>(
      `/courses/${encodeURIComponent(courseId)}/topics/${encodeURIComponent(topicId)}`,
    )
    return { ...topic, courseId: Number(courseId) }
  } catch (error) {
    // 422: the id in the URL is not a number.
    if (error instanceof ApiError && (error.status === 404 || error.status === 422)) return null
    throw error
  }
}
