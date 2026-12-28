const { failure } = require('../utils/responseHelper')
const httpStatus = require('../constants/httpStatus')
const messages = require('../constants/messages')
const env = require('../config/env')

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error(err)
  if (err.code === 'ER_DATA_TOO_LONG') {
    return failure(res, { statusCode: httpStatus.BAD_REQUEST, message: messages.VALUE_TOO_LONG })
  }
  return failure(res, {
    statusCode: err.statusCode || httpStatus.INTERNAL_SERVER_ERROR,
    // Only errors we raised ourselves carry a status; others may expose internals.
    message: err.statusCode ? err.message : messages.SERVER_ERROR,
    errors: env.nodeEnv === 'development' ? err.stack : undefined,
  })
}

module.exports = errorHandler
