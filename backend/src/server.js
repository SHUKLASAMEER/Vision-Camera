const app = require('./app')
const env = require('./config/env')
const { createSchema } = require('./db/schema')

async function start() {
  await createSchema()
  app.listen(env.port, () => {
    console.log(`Vision Camera API listening on port ${env.port} [${env.nodeEnv}]`)
  })
}

start().catch((error) => {
  console.error(`Could not start, check that MySQL is running and the DB_* settings are right (first time: npm run db:setup): ${error.message}`)
  process.exit(1)
})
