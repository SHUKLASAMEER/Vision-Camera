const { ROLES } = require('../constants/roles')
const { createUser } = require('../models/user.model')
const { hashSync } = require('../lib/bcrypt.lib')

// Passwords are bcrypt-hashed at boot — never stored or compared in plain
// text, even though this is mock/in-memory data.
const users = [
  createUser({
    id: 1,
    email: 'admin@visioncamera.com',
    passwordHash: hashSync('admin@123'),
    name: 'Anjali Sharma',
    role: ROLES.ADMIN,
  }),
  createUser({
    id: 2,
    email: 'subadmin@visioncamera.com',
    passwordHash: hashSync('subadmin@123'),
    name: 'Anjali Sharma',
    role: ROLES.SUBADMIN,
  }),
]

module.exports = users
