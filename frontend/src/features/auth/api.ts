import { request, setToken } from '@/shared/lib/api'

interface TokenResponse {
  access_token: string
  token_type: string
}

export async function login(email: string, password: string) {
  // FastAPI's OAuth2PasswordRequestForm expects form data and calls the email "username".
  const body = new URLSearchParams({ username: email, password })
  const token = await request<TokenResponse>('/auth/login', { method: 'POST', body })
  setToken(token.access_token)
}
