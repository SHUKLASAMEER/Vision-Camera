const STORAGE_KEY = 'vision_camera_user'

// Mock credentials — swap loginRequest's internals for a real API call later.
// Keep the { success, user } / { success, error } return shape so callers
// (AuthContext) never have to change.
const MOCK_CREDENTIALS = {
  email: 'admin@visioncamera.com',
  password: 'admin@123',
}

const MOCK_USER = {
  email: 'admin@visioncamera.com',
  name: 'Anjali Sharma',
  role: 'Admin Manager',
}

export function loginRequest(email, password) {
  if (email === MOCK_CREDENTIALS.email && password === MOCK_CREDENTIALS.password) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_USER))
    return { success: true, user: MOCK_USER }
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
