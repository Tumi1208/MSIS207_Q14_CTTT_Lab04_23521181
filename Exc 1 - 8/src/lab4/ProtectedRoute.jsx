import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from './AuthContext'

export default function ProtectedRoute({ isAllowed, redirectTo = '/' }) {
  const auth = useAuth()
  const canView =
    typeof isAllowed === 'boolean' ? isAllowed : auth?.isAuthenticated || false

  return canView ? <Outlet /> : <Navigate to={redirectTo} replace />
}
