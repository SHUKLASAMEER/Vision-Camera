const { AsyncLocalStorage } = require('node:async_hooks')
const mysql = require('mysql2/promise')
const env = require('../config/env')

const CONNECTION_LIMIT = 5
const LOCK_SQL = 'SELECT id FROM write_lock WHERE id = 1 FOR UPDATE'

const transactionStorage = new AsyncLocalStorage()
let pool = null

function getPool() {
  pool ??= mysql.createPool({
    ...env.db,
    connectionLimit: CONNECTION_LIMIT,
    charset: 'utf8mb4',
    timezone: 'Z',
  })
  return pool
}

// Runs on the current transaction's connection when there is one.
async function execute(sql, params = []) {
  const executor = transactionStorage.getStore() ?? getPool()
  const [result] = await executor.execute(sql, params)
  return result
}

// Makes a service function all-or-nothing. Calls nested inside another
// transactional function join it. Writes take one shared lock, so two people
// can't sell the same unit or add the same new product at the same moment.
function transactional(fn) {
  return async (...args) => {
    if (transactionStorage.getStore()) return fn(...args)

    const connection = await getPool().getConnection()
    try {
      await connection.beginTransaction()
      await connection.query(LOCK_SQL)
      const result = await transactionStorage.run(connection, () => fn(...args))
      await connection.commit()
      return result
    } catch (error) {
      await connection.rollback()
      throw error
    } finally {
      connection.release()
    }
  }
}

async function closePool() {
  await pool?.end()
  pool = null
}

module.exports = { execute, transactional, closePool }
