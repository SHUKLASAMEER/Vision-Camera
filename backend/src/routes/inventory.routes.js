const { Router } = require('express')
const inventoryController = require('../controllers/inventory.controller')
const importController = require('../controllers/import.controller')
const authenticate = require('../middleware/authenticate.middleware')
const authorize = require('../middleware/authorize.middleware')
const { ROLES } = require('../constants/roles')
const {
  createInStockValidation,
  scanInStockValidation,
  updateInStockValidation,
  sellInStockValidation,
  createSoldValidation,
  updateSoldValidation,
} = require('../validations/inventory.validation')
const {
  importInStockValidation,
  importSoldValidation,
} = require('../validations/import.validation')

const router = Router()
const anyRole = authorize(ROLES.ADMIN, ROLES.SUBADMIN)

router.get('/in-stock', authenticate, anyRole, inventoryController.getInStock)
router.post(
  '/in-stock',
  authenticate,
  anyRole,
  createInStockValidation,
  inventoryController.createInStock,
)
router.post(
  '/in-stock/scan',
  authenticate,
  anyRole,
  scanInStockValidation,
  inventoryController.scanInStock,
)
router.post(
  '/in-stock/import',
  authenticate,
  anyRole,
  importInStockValidation,
  importController.importInStock,
)
router.put(
  '/in-stock/:id',
  authenticate,
  anyRole,
  updateInStockValidation,
  inventoryController.updateInStock,
)
router.delete('/in-stock/:id', authenticate, anyRole, inventoryController.deleteInStock)
router.post(
  '/in-stock/:id/sell',
  authenticate,
  anyRole,
  sellInStockValidation,
  inventoryController.sellInStock,
)

router.get('/sold', authenticate, anyRole, inventoryController.getSold)
router.post('/sold', authenticate, anyRole, createSoldValidation, inventoryController.createSold)
router.post(
  '/sold/import',
  authenticate,
  anyRole,
  importSoldValidation,
  importController.importSold,
)
router.put(
  '/sold/:id',
  authenticate,
  anyRole,
  updateSoldValidation,
  inventoryController.updateSold,
)
router.delete('/sold/:id', authenticate, anyRole, inventoryController.deleteSold)
router.post('/sold/:id/restore', authenticate, anyRole, inventoryController.restoreSold)

module.exports = router
