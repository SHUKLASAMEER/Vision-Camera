// Thin fetch wrapper the frontend uses to talk to backend/ — see
// backend/src/routes for the exact endpoints this calls.
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api/v1'
const TOKEN_KEY = 'vision_camera_token'

function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

function buildQuery(params) {
  if (!params) return ''
  const usable = Object.entries(params).filter(
    ([, value]) => value !== undefined && value !== null && value !== '',
  )
  if (!usable.length) return ''
  return `?${new URLSearchParams(usable).toString()}`
}

async function request(path, options = {}) {
  const token = getToken()

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const error = new Error(data?.message ?? 'Request failed.')
    error.statusCode = response.status
    error.errors = data?.errors ?? null
    throw error
  }

  return data
}

export const apiClient = {
  get: (path, params) => request(`${path}${buildQuery(params)}`, { method: 'GET' }),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
  put: (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (path) => request(path, { method: 'DELETE' }),
}
