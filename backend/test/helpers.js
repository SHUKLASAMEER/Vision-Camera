// Tests wipe their database, so they only ever run on one named *_test.
process.env.DB_NAME = process.env.TEST_DB_NAME || 'mould_protector_test'
if (!process.env.DB_NAME.endsWith('_test')) throw new Error('TEST_DB_NAME must end with _test.')

const mysql = require('mysql2/promise')
const env = require('../src/config/env')
const app = require('../src/app')
const { closePool } = require('../src/db/pool')
const { createSchema } = require('../src/db/schema')
const { seedDemoData } = require('../src/db/seedDemoData')

async function resetDatabase() {
  const { database, ...connection } = env.db
  const admin = await mysql.createConnection(connection)
  await admin.query(`DROP DATABASE IF EXISTS \`${database}\``)
  await admin.query(`CREATE DATABASE \`${database}\``)
  await admin.end()
  await createSchema()
  await seedDemoData()
}

// Starts the API on a clean demo database and logs in as admin.
async function startTestApi() {
  await resetDatabase()
  const server = app.listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  const base = `http://127.0.0.1:${server.address().port}/api/v1`

  let token = null
  async function call(method, path, body, auth = token) {
    const response = await fetch(`${base}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(auth ? { Authorization: `Bearer ${auth}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    return { status: response.status, body: await response.json() }
  }
  const login = await call('POST', '/auth/login', {
    email: 'admin@visioncamera.com',
    password: 'admin@123',
  })
  token = login.body.data.token

  async function stop() {
    await new Promise((resolve) => server.close(resolve))
    await closePool()
  }
  return { call, stop }
}

module.exports = { startTestApi }
