function createUser({ id, email, passwordHash, name, role }) {
  return { id, email, passwordHash, name, role }
}

function toSafeUser(user) {
  const { passwordHash: _passwordHash, ...safeUser } = user
  return safeUser
}

module.exports = { createUser, toSafeUser }
