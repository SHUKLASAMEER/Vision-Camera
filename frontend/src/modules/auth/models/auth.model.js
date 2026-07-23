import { getFirstRoutePath, ROLE_BASE_PATH } from '@/constants/navigation'

const STORAGE_KEY = 'vision_camera_user'

// Mock user directory — swap loginRequest's internals for a real API call later.
// Keep the { success, user } / { success, error } return shape so callers
// (AuthContext) never have to change.
const USERS = [
  {
    email: 'admin@visioncamera.com',
    password: 'admin@123',
    name: 'Anjali Sharma',
    role: 'Admin Manager',
    roleKey: 'admin',
  },
  {
    email: 'subadmin@visioncamera.com',
    password: 'subadmin@123',
    name: 'Anjali Sharma',
    role: 'Sub Admin',
    roleKey: 'subadmin',
  },
]

// Where each role lands after login / where role-gated routes send them back to.
// Derived from NAV_ITEMS so it always points at the first page a role can see.
export const ROLE_HOME = {
  admin: getFirstRoutePath(ROLE_BASE_PATH.admin, 'admin'),
  subadmin: getFirstRoutePath(ROLE_BASE_PATH.subadmin, 'subadmin'),
}

export function loginRequest(email, password) {
  const match = USERS.find((u) => u.email === email && u.password === password)
  if (match) {
    const { password: _password, ...user } = match
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    return { success: true, user }
  }
  return { success: false, error: 'Invalid email or password.' }
}

export function getStoredUser() {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : null
}

export function clearStoredUser() {
  localStorage.removeItem(STORAGE_KEY)
}
