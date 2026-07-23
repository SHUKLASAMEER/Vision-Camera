const { failure } = require('../utils/responseHelper')
const httpStatus = require('../constants/httpStatus')
const messages = require('../constants/messages')
const env = require('../config/env')

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error(err)
  return failure(res, {
    statusCode: err.statusCode || httpStatus.INTERNAL_SERVER_ERROR,
    message: err.message || messages.SERVER_ERROR,
    errors: env.nodeEnv === 'development' ? err.stack : undefined,
  })
}

module.exports = errorHandler
