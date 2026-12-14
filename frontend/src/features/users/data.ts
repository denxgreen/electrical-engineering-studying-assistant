import type { User } from './types'

// In-memory "database": the signed-in user. Replaced by real auth later.
const currentUser: User = { id: 'u1', name: 'Alex Morgan', role: 'student' }

export function getCurrentUser(): User {
  return currentUser
}
