const { Router } = require('express')
const clientController = require('../controllers/client.controller')
const importController = require('../controllers/import.controller')
const authenticate = require('../middleware/authenticate.middleware')
const authorize = require('../middleware/authorize.middleware')
const { ROLES } = require('../constants/roles')
const {
  createClientValidation,
  updateClientValidation,
  assignDevicesValidation,
} = require('../validations/client.validation')

const { importClientsValidation } = require('../validations/import.validation')

const router = Router()
const anyRole = authorize(ROLES.ADMIN, ROLES.SUBADMIN)

router.get('/', authenticate, anyRole, clientController.getClients)
router.post('/', authenticate, anyRole, createClientValidation, clientController.createClient)
router.post(
  '/import',
  authenticate,
  anyRole,
  importClientsValidation,
  importController.importClients,
)
router.get('/:id', authenticate, anyRole, clientController.getClientById)
router.put('/:id', authenticate, anyRole, updateClientValidation, clientController.updateClient)
router.delete('/:id', authenticate, anyRole, clientController.deleteClient)
router.put(
  '/:id/devices',
  authenticate,
  anyRole,
  assignDevicesValidation,
  clientController.assignDevices,
)

module.exports = router
