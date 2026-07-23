const { Router } = require('express')
const notificationController = require('../controllers/notification.controller')
const authenticate = require('../middleware/authenticate.middleware')

const router = Router()

// Notifications are a shared inbox visible to any authenticated user
// (Admin and Sub Admin both have the bell icon) — no role restriction.
router.get('/', authenticate, notificationController.getNotifications)
router.put('/read-all', authenticate, notificationController.markAllAsRead)
router.put('/:id/read', authenticate, notificationController.markAsRead)
router.delete('/', authenticate, notificationController.clearAll)

module.exports = router
