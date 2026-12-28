require('dotenv').config()

const isProduction = process.env.NODE_ENV === 'production'

if (isProduction && !(process.env.DB_USER && process.env.DB_PASSWORD && process.env.DB_NAME)) {
  throw new Error('DB_USER, DB_PASSWORD and DB_NAME must be set in production.')
}

const LOOPBACK_HOSTS = ['127.0.0.1', '::1', 'localhost']
const dbHost = process.env.DB_HOST || '127.0.0.1'

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 4000,
  jwtSecret: process.env.JWT_SECRET || 'vision-camera-dev-secret-change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  db: {
    host: dbHost,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'mould_protector',
    // MySQL 8 logins need the server's public key. Fetching it is safe only
    // when the connection never leaves this machine.
    allowPublicKeyRetrieval: LOOPBACK_HOSTS.includes(dbHost),
  },
}

module.exports = env
