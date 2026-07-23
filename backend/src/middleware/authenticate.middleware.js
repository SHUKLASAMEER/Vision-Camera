const jwtLib = require('../lib/jwt.lib')
const { failure } = require('../utils/responseHelper')
const httpStatus = require('../constants/httpStatus')
const messages = require('../constants/messages')

function authenticate(req, res, next) {
  const header = req.headers.authorization
  const token = header?.startsWith('Bearer ') ? header.slice(7) : null

  if (!token) {
    return failure(res, { statusCode: httpStatus.UNAUTHORIZED, message: messages.UNAUTHORIZED })
  }

  try {
    req.user = jwtLib.verify(token)
    return next()
  } catch {
    return failure(res, { statusCode: httpStatus.UNAUTHORIZED, message: messages.UNAUTHORIZED })
  }
}

module.exports = authenticate
