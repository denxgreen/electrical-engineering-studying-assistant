const BASE_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'
const TOKEN_KEY = 'accessToken'

export class ApiError extends Error {
  readonly status: number

  constructor(status: number) {
    super(`Request failed with status ${status}`)
    this.name = 'ApiError'
    this.status = status
  }
}

export function setToken(token: string) {
  sessionStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  sessionStorage.removeItem(TOKEN_KEY)
}

/** Sends a request to the backend and returns the parsed JSON. Throws ApiError on a non-2xx status. */
export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, init)
  if (!response.ok) throw new ApiError(response.status)
  return response.json()
}

/** `request` for protected endpoints: sends the token, and goes to the login page if it is missing or expired. */
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers)
  const token = sessionStorage.getItem(TOKEN_KEY)
  if (token) headers.set('Authorization', `Bearer ${token}`)

  try {
    return await request<T>(path, { ...init, headers })
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      clearToken()
      window.location.assign('/login')
    }
    throw error
  }
}
