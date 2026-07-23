const { Router } = require('express')
const { getDashboard } = require('../controllers/dashboard.controller')
const authenticate = require('../middleware/authenticate.middleware')
const authorize = require('../middleware/authorize.middleware')
const { ROLES } = require('../constants/roles')

const router = Router()

// Dashboard is Admin-only — mirrors the frontend's role-based nav/route
// restriction (Sub Admin has no Dashboard).
router.get('/', authenticate, authorize(ROLES.ADMIN), getDashboard)

module.exports = router
