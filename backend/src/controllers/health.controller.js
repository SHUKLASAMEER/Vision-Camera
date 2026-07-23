const { success } = require('../utils/responseHelper')

function getHealth(req, res) {
  return success(res, {
    message: 'Service is healthy.',
    data: { status: 'ok', uptime: process.uptime() },
  })
}

module.exports = { getHealth }
