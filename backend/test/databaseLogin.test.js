const test = require('node:test')
const assert = require('node:assert/strict')
const mysql = require('mysql2/promise')
require('./helpers')
const env = require('../src/config/env')

const USER = 'mould_login_test'
const PASSWORD = 'login-test-only'

test('logs in to a local MySQL with a password-protected user', async () => {
  const { database: _database, ...server } = env.db
  const root = await mysql.createConnection(server)
  try {
    await root.query(`DROP USER IF EXISTS '${USER}'@'localhost'`)
    // A new user is never in the server's login cache, so the full login runs.
    await root.query(`CREATE USER '${USER}'@'localhost' IDENTIFIED BY '${PASSWORD}'`)

    const connection = await mysql.createConnection({ ...server, user: USER, password: PASSWORD })
    const [[row]] = await connection.query('SELECT 1 AS ok')
    await connection.end()

    assert.equal(row.ok, 1)
  } finally {
    await root.query(`DROP USER IF EXISTS '${USER}'@'localhost'`)
    await root.end()
  }
})
