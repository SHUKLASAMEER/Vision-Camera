const authService = require('../services/auth.service')
const jwtLib = require('../lib/jwt.lib')

async function login(email, password) {
  const user = await authService.validateCredentials(email, password)
  if (!user) return null

  const token = jwtLib.sign({ id: user.id, email: user.email, role: user.role })

  return { user, token }
}

module.exports = { login }
