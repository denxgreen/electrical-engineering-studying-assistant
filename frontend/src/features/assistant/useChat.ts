import { useSyncExternalStore } from 'react'
import { getMessages, isReplying, sendMessage, subscribe } from './chatStore'

export function useChat(topicId: string) {
  const messages = useSyncExternalStore(subscribe, () => getMessages(topicId))
  const replying = useSyncExternalStore(subscribe, () => isReplying(topicId))

  return {
    messages,
    isReplying: replying,
    send: (content: string) => sendMessage(topicId, content),
  }
}
