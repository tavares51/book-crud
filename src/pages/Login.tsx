import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { login } from '../app/auth'

type LocationState = { from?: { pathname?: string } }

export function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as LocationState | null)?.from?.pathname || '/books'

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    login(username.trim(), password)
      .then((result) => {
        if (!result.ok) {
          setError(result.error)
          return
        }
        navigate(from, { replace: true })
      })
      .catch(() => setError('Erro ao fazer login.'))
  }

  return (
    <div className="container" style={{ maxWidth: 520 }}>
      <div className="card">
        <h1 style={{ marginTop: 0 }}>Login</h1>
        <form className="grid form-grid" onSubmit={handleSubmit}>
          <label className="stack">
            <strong>Usuario</strong>
            <input
              className="field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </label>

          <label className="stack">
            <strong>Senha</strong>
            <input
              className="field"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </label>

          {error ? <small style={{ color: 'crimson' }}>{error}</small> : null}

          <div className="row" style={{ justifyContent: 'flex-end' }}>
            <button className="btn" type="submit">
              Entrar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
