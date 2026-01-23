import { Navigate, createBrowserRouter, useLocation } from 'react-router-dom'
import { isAuthenticated } from './auth'
import { BooksList } from '../pages/Books/List'
import { BookDetails } from '../pages/Books/Details'
import { Login } from '../pages/Login'

type AuthProps = { children: JSX.Element }

function RequireAuth({ children }: AuthProps) {
  const location = useLocation()
  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  return children
}

export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  { path: '/', element: <RequireAuth><BooksList /></RequireAuth> },
  { path: '/books', element: <RequireAuth><BooksList /></RequireAuth> },
  { path: '/books/:id', element: <RequireAuth><BookDetails /></RequireAuth> },
])
