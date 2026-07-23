const userRepository = require('../repositories/user.repository.mock')
const bcryptLib = require('../lib/bcrypt.lib')

async function validateCredentials(email, password) {
  const user = userRepository.findByEmail(email)
  if (!user) return null

  const isMatch = await bcryptLib.compare(password, user.passwordHash)
  if (!isMatch) return null

  return user
}

module.exports = { validateCredentials }
