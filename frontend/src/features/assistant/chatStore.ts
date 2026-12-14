import type { Message, MessageRole } from './types'

/*
 * In-memory chat "database", one conversation per topic.
 * A tiny external store (subscribe + immutable snapshots) so it can be read
 * with useSyncExternalStore and survives navigation between topics.
 * Replaced by API calls once the backend is connected.
 */

interface State {
  messages: Readonly<Record<string, readonly Message[]>>
  replying: Readonly<Record<string, boolean>>
}

const EMPTY: readonly Message[] = []
const PLACEHOLDER_REPLY =
  'This is a placeholder reply. The assistant will answer for real once the frontend is connected to the backend.'
const REPLY_DELAY_MS = 800

let state: State = { messages: {}, replying: {} }
const listeners = new Set<() => void>()

function setState(next: State) {
  state = next
  listeners.forEach((listener) => listener())
}

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getMessages(topicId: string): readonly Message[] {
  return state.messages[topicId] ?? EMPTY
}

export function isReplying(topicId: string): boolean {
  return state.replying[topicId] ?? false
}

function append(topicId: string, role: MessageRole, content: string) {
  const message: Message = { id: crypto.randomUUID(), role, content, createdAt: Date.now() }
  setState({ ...state, messages: { ...state.messages, [topicId]: [...getMessages(topicId), message] } })
}

function setReplying(topicId: string, value: boolean) {
  setState({ ...state, replying: { ...state.replying, [topicId]: value } })
}

export function sendMessage(topicId: string, content: string) {
  const text = content.trim()
  if (!text || isReplying(topicId)) return

  append(topicId, 'user', text)
  setReplying(topicId, true)
  setTimeout(() => {
    append(topicId, 'assistant', PLACEHOLDER_REPLY)
    setReplying(topicId, false)
  }, REPLY_DELAY_MS)
}
