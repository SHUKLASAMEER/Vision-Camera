import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/shared/hooks/useAuth'
import { ROLE_HOME } from '@/modules/auth/models/auth.model'

function ProtectedRoute({ allowedRoles }) {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.roleKey)) {
    return <Navigate to={ROLE_HOME[user.roleKey] ?? '/login'} replace />
  }

  return <Outlet />
}

export default ProtectedRoute
