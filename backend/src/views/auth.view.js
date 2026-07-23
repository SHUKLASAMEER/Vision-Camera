const { toSafeUser } = require('../models/user.model')

function toAuthResponse({ user, token }) {
  return {
    token,
    user: toSafeUser(user),
  }
}

module.exports = { toAuthResponse }
