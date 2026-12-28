const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const { requestLogger } = require('../utils/logger')
const routes = require('../routes')
const notFound = require('../middleware/notFound.middleware')
const errorHandler = require('../middleware/errorHandler.middleware')

// Fits a large inventory import. nginx needs client_max_body_size of at least
// this much, its default is 1 MB.
const JSON_BODY_LIMIT = '5mb'

function createExpressApp() {
  const app = express()

  app.use(helmet())
  app.use(cors())
  app.use(express.json({ limit: JSON_BODY_LIMIT }))
  app.use(requestLogger())

  app.use('/api/v1', routes)

  app.use(notFound)
  app.use(errorHandler)

  return app
}

module.exports = createExpressApp
