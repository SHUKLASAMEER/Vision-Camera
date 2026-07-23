const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const { requestLogger } = require('../utils/logger')
const routes = require('../routes')
const notFound = require('../middleware/notFound.middleware')
const errorHandler = require('../middleware/errorHandler.middleware')

function createExpressApp() {
  const app = express()

  app.use(helmet())
  app.use(cors())
  app.use(express.json())
  app.use(requestLogger())

  app.use('/api/v1', routes)

  app.use(notFound)
  app.use(errorHandler)

  return app
}

module.exports = createExpressApp
