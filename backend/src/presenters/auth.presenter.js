const authService = require('../services/auth.service')
const jwtLib = require('../lib/jwt.lib')
const { notify } = require('../services/notify')

async function login(email, password) {
  const user = await authService.validateCredentials(email, password)
  if (!user) return null

  const token = jwtLib.sign({ id: user.id, email: user.email, role: user.role })

  await notify({
    type: 'auth.login',
    title: 'Login Successful',
    message: `${user.name} logged in.`,
    actorId: user.id,
  })

  return { user, token }
}

async function logout(user) {
  await notify({
    type: 'auth.logout',
    title: 'Logout',
    message: `${user?.name ?? 'A user'} logged out.`,
    actorId: user?.id,
  })
}

module.exports = { login, logout }
