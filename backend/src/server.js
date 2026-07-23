const app = require('./app')
const env = require('./config/env')

const server = app.listen(env.port, () => {
  console.log(`Vision Camera API listening on port ${env.port} [${env.nodeEnv}]`)
})

module.exports = server
