import { useCallback, useEffect, useState } from 'react'
import { fetchCourses, fetchTopic, fetchTopics } from './api'

type RequestState<T> =
  | { status: 'loading' }
  | { status: 'error'; error: unknown }
  | { status: 'success'; data: T }

/** Runs `load` on mount and whenever it changes. `load` must be stable (module-level or useCallback). */
function useRequest<T>(load: () => Promise<T>): RequestState<T> {
  const [result, setResult] = useState<{ load: () => Promise<T>; state: RequestState<T> } | null>(null)

  useEffect(() => {
    let ignore = false
    load().then(
      (data) => {
        if (!ignore) setResult({ load, state: { status: 'success', data } })
      },
      (error: unknown) => {
        if (!ignore) setResult({ load, state: { status: 'error', error } })
      },
    )
    // Drop a response that arrives after `load` changed or the component unmounted.
    return () => {
      ignore = true
    }
  }, [load])

  // A result of a previous `load` is outdated: the new one is still loading.
  return result?.load === load ? result.state : { status: 'loading' }
}

export function useCourses() {
  return useRequest(fetchCourses)
}

export function useTopics(courseId: number) {
  return useRequest(useCallback(() => fetchTopics(courseId), [courseId]))
}

export function useTopic(courseId: string, topicId: string) {
  return useRequest(useCallback(() => fetchTopic(courseId, topicId), [courseId, topicId]))
}
