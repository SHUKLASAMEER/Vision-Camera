const { Router } = require('express')
const employeeController = require('../controllers/employee.controller')
const authenticate = require('../middleware/authenticate.middleware')
const authorize = require('../middleware/authorize.middleware')
const { ROLES } = require('../constants/roles')
const {
  createEmployeeValidation,
  updateEmployeeValidation,
} = require('../validations/employee.validation')

const router = Router()
const anyRole = authorize(ROLES.ADMIN, ROLES.SUBADMIN)
const adminOnly = authorize(ROLES.ADMIN)

// Reads stay open to both roles — Sub Admin's client forms need the employee
// list for the "Assign Employee" dropdown even though only Admin manages
// the Employee Management module itself.
router.get('/', authenticate, anyRole, employeeController.getEmployees)
router.get('/:id', authenticate, anyRole, employeeController.getEmployeeById)
router.post(
  '/',
  authenticate,
  adminOnly,
  createEmployeeValidation,
  employeeController.createEmployee,
)
router.put(
  '/:id',
  authenticate,
  adminOnly,
  updateEmployeeValidation,
  employeeController.updateEmployee,
)
router.delete('/:id', authenticate, adminOnly, employeeController.deleteEmployee)

module.exports = router
