import { apiClient } from '@/shared/services/apiClient'
import { getFirstRoutePath, ROLE_BASE_PATH } from '@/shared/constants/navigation'
import { ROLE_KEYS, ROLE_LABELS } from '@/shared/models/role.model'

const STORAGE_KEY = 'vision_camera_user'
const TOKEN_KEY = 'vision_camera_token'

// Where each role lands after login / where role-gated routes send them back to.
// Derived from NAV_ITEMS so it always points at the first page a role can see.
export const ROLE_HOME = {
  [ROLE_KEYS.ADMIN]: getFirstRoutePath(ROLE_BASE_PATH[ROLE_KEYS.ADMIN], ROLE_KEYS.ADMIN),
  [ROLE_KEYS.SUBADMIN]: getFirstRoutePath(
    ROLE_BASE_PATH[ROLE_KEYS.SUBADMIN],
    ROLE_KEYS.SUBADMIN,
  ),
}

// The backend returns { id, email, name, role } where role is the raw key
// ('admin'/'subadmin'). The UI has always shown a friendlier label
// ('Admin Manager'/'Sub Admin') in the Navbar, so keep both: roleKey for
// routing/authorization, role for display.
function toClientUser(user) {
  return {
    ...user,
    roleKey: user.role,
    role: ROLE_LABELS[user.role] ?? user.role,
  }
}

export async function loginRequest(email, password) {
  try {
    const response = await apiClient.post('/auth/login', { email, password })
    const { token, user } = response.data
    const clientUser = toClientUser(user)
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clientUser))
    return { success: true, user: clientUser }
  } catch (error) {
    return { success: false, error: error.message || 'Invalid email or password.' }
  }
}

export function getStoredUser() {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : null
}

export function clearStoredUser() {
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(TOKEN_KEY)
}
