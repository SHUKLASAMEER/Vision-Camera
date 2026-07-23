const users = require('../mock/users.mock')

// In-memory only — swap this file's internals for a Prisma-backed repository
// later without touching any service or controller that calls it.
function findByEmail(email) {
  return users.find((user) => user.email === email) || null
}

function findById(id) {
  return users.find((user) => user.id === id) || null
}

module.exports = { findByEmail, findById }
