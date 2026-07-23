const { failure } = require('../utils/responseHelper')
const httpStatus = require('../constants/httpStatus')
const messages = require('../constants/messages')

function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return failure(res, { statusCode: httpStatus.FORBIDDEN, message: messages.FORBIDDEN })
    }
    return next()
  }
}

module.exports = authorize
