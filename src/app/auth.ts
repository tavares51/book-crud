const AUTH_KEY = 'books-auth'

type AuthPayload = {
  access_token: string
  token_type: string
}

type AuthErrorDetail = {
  loc: (string | number)[]
  msg: string
  type: string
}

type AuthError = {
  detail?: AuthErrorDetail[]
}

export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false
  return Boolean(localStorage.getItem(AUTH_KEY))
}

export function getAuthToken(): AuthPayload | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(AUTH_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as AuthPayload
  } catch {
    return null
  }
}

export async function login(username: string, password: string) {
  const response = await fetch('http://localhost:8000/auth/login', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  })

  if (!response.ok) {
    const errorBody = (await response.json().catch(() => null)) as AuthError | null
    const message =
      errorBody?.detail?.[0]?.msg ?? 'Credenciais invalidas.'
    return { ok: false, error: message }
  }

  const payload = (await response.json()) as AuthPayload
  if (!payload?.access_token) {
    return { ok: false, error: 'Resposta de login inesperada.' }
  }

  if (typeof window !== 'undefined') {
    localStorage.setItem(AUTH_KEY, JSON.stringify(payload))
  }
  return { ok: true }
}

export function logout() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(AUTH_KEY)
}
