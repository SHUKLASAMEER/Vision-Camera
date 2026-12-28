// One-time setup for a developer's computer: creates the database and a user
// for this app only, then saves that login in .env. The MySQL admin password
// is asked for once and never stored.
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const readline = require('node:readline')
const { Writable } = require('node:stream')
const mysql = require('mysql2/promise')

const ENV_FILE = path.join(__dirname, '..', '.env')
const ENV_EXAMPLE_FILE = path.join(__dirname, '..', '.env.example')
const HOST = '127.0.0.1'
const PORT = Number(process.env.MYSQL_PORT) || 3306
const ADMIN_USER = process.env.MYSQL_ADMIN_USER || 'root'
const DB_NAME = 'mould_protector'
const APP_ACCOUNT = "'mould_protector'@'localhost'"

function askHidden(question) {
  const silentOutput = new Writable({ write: (_chunk, _encoding, done) => done() })
  const prompt = readline.createInterface({
    input: process.stdin,
    output: silentOutput,
    terminal: process.stdin.isTTY,
  })
  // Only now is the terminal's own echo off.
  process.stdout.write(question)
  return new Promise((resolve) => {
    prompt.on('SIGINT', () => process.exit(130))
    prompt.question('', (answer) => {
      prompt.close()
      process.stdout.write('\n')
      resolve(answer)
    })
  })
}

async function createDatabase(adminPassword, appPassword) {
  const connection = await mysql.createConnection({
    host: HOST,
    port: PORT,
    user: ADMIN_USER,
    password: adminPassword,
    allowPublicKeyRetrieval: true, // Safe here: the connection stays on this computer.
  })
  try {
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${DB_NAME} CHARACTER SET utf8mb4`)
    await connection.query(`CREATE USER IF NOT EXISTS ${APP_ACCOUNT} IDENTIFIED BY ?`, [appPassword])
    await connection.query(`ALTER USER ${APP_ACCOUNT} IDENTIFIED BY ?`, [appPassword])
    await connection.query(`GRANT ALL PRIVILEGES ON ${DB_NAME}.* TO ${APP_ACCOUNT}`)
  } finally {
    await connection.end()
  }
}

function saveSettings(appPassword) {
  const current = fs.readFileSync(fs.existsSync(ENV_FILE) ? ENV_FILE : ENV_EXAMPLE_FILE, 'utf8')
  const otherLines = current.split(/\r?\n/).filter((line) => !/^\s*DB_\w+\s*=/.test(line))
  const settings = [
    `DB_HOST=${HOST}`,
    `DB_PORT=${PORT}`,
    'DB_USER=mould_protector',
    `DB_PASSWORD=${appPassword}`,
    `DB_NAME=${DB_NAME}`,
  ]
  fs.writeFileSync(ENV_FILE, `${otherLines.join('\n').trimEnd()}\n\n${settings.join('\n')}\n`)
}

async function run() {
  if (process.env.NODE_ENV === 'production') throw new Error('This is for local computers only.')
  const adminPassword = await askHidden(`MySQL password for "${ADMIN_USER}" (nothing shows while you type): `)
  const appPassword = crypto.randomBytes(24).toString('hex')
  await createDatabase(adminPassword, appPassword)
  saveSettings(appPassword)
  console.log('Database is ready and saved in backend/.env. Start the backend with: npm run dev')
}

run().catch((error) => {
  const hint = {
    ER_ACCESS_DENIED_ERROR: 'That password is not right. Nothing was changed.',
    ECONNREFUSED: `MySQL is not running on port ${PORT}. Start it and try again.`,
  }[error.code]
  console.error(hint ?? `Setup failed: ${error.message}`)
  process.exitCode = 1
})
