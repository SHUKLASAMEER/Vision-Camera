const bcrypt = require('bcrypt')

const SALT_ROUNDS = 10

function hashSync(plainText) {
  return bcrypt.hashSync(plainText, SALT_ROUNDS)
}

function compare(plainText, hashed) {
  return bcrypt.compare(plainText, hashed)
}

module.exports = { hashSync, compare }
