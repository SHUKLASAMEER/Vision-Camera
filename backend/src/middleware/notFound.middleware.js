const { failure } = require('../utils/responseHelper')
const httpStatus = require('../constants/httpStatus')

function notFound(req, res) {
  return failure(res, {
    statusCode: httpStatus.NOT_FOUND,
    message: `Route ${req.originalUrl} not found.`,
  })
}

module.exports = notFound
