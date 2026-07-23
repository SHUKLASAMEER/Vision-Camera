const { Router } = require('express')
const authController = require('../controllers/auth.controller')
const { loginValidation } = require('../validations/auth.validation')
const authenticate = require('../middleware/authenticate.middleware')

const router = Router()

router.post('/login', loginValidation, authController.login)
router.post('/logout', authenticate, authController.logout)
router.get('/me', authenticate, authController.me)

module.exports = router
