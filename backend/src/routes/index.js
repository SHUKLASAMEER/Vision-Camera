const { Router } = require('express')
const healthRoutes = require('./health.routes')
const authRoutes = require('./auth.routes')
const dashboardRoutes = require('./dashboard.routes')
const inventoryRoutes = require('./inventory.routes')
const employeeRoutes = require('./employee.routes')
const clientRoutes = require('./client.routes')
const notificationRoutes = require('./notification.routes')

const router = Router()

router.use('/health', healthRoutes)
router.use('/auth', authRoutes)
router.use('/dashboard', dashboardRoutes)
router.use('/inventory', inventoryRoutes)
router.use('/employees', employeeRoutes)
router.use('/clients', clientRoutes)
router.use('/notifications', notificationRoutes)

module.exports = router
