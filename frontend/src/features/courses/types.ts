export type TopicBlock =
  | { type: 'text'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'formula'; text: string }

export interface Topic {
  id: string
  courseId: string
  title: string
  subheading: string
  blocks: TopicBlock[]
}

export interface Course {
  id: string
  title: string
  topics: Topic[]
}
