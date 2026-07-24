const employeeRepository = require('../repositories/employee.repository.mock')
const clientRepository = require('../repositories/client.repository.mock')
const { notify } = require('../services/notify')
const { applySearch } = require('../utils/queryHelpers')

const SEARCH_FIELDS = ['fullName', 'email', 'phone']

function badRequestError(message) {
  const error = new Error(message)
  error.statusCode = 400
  return error
}

function listEmployees(query = {}) {
  const { q } = query
  return applySearch(employeeRepository.getAll(), SEARCH_FIELDS, q)
}

function getEmployeeById(id) {
  return employeeRepository.getById(id)
}

function assertEmailAvailable(email, excludeId) {
  const existing = employeeRepository.getByEmail(email)
  if (existing && existing.id !== Number(excludeId)) {
    throw badRequestError('An employee with this email already exists.')
  }
}

function assertEmployeeIdAvailable(employeeId, excludeId) {
  const existing = employeeRepository.getByEmployeeId(employeeId)
  if (existing && existing.id !== Number(excludeId)) {
    throw badRequestError('Employee ID already exists.')
  }
}

function addEmployee(payload, actor) {
  assertEmployeeIdAvailable(payload.employeeId)
  assertEmailAvailable(payload.email)
  const employee = employeeRepository.add(payload)
  notify({
    type: 'employee.created',
    title: 'Employee Added',
    message: `Employee "${employee.fullName}" has been added.`,
    actorId: actor?.id,
  })
  return employee
}

function updateEmployee(id, payload, actor) {
  if (payload.employeeId) assertEmployeeIdAvailable(payload.employeeId, id)
  if (payload.email) assertEmailAvailable(payload.email, id)
  const employee = employeeRepository.update(id, payload)
  if (!employee) return null
  notify({
    type: 'employee.updated',
    title: 'Employee Updated',
    message: `Updated employee details for "${employee.fullName}".`,
    actorId: actor?.id,
  })
  return employee
}

// Employees referenced by a client's `assignTo` field are in use — block the
// delete rather than leaving clients pointing at a removed employee.
function removeEmployee(id, actor) {
  const employee = employeeRepository.getById(id)
  if (!employee) return null

  const isAssigned = clientRepository
    .getAll()
    .some((client) => client.assignTo === employee.fullName)
  if (isAssigned) {
    throw badRequestError(
      'This employee is assigned to one or more clients and cannot be deleted.',
    )
  }

  employeeRepository.remove(id)
  notify({
    type: 'employee.deleted',
    title: 'Employee Deleted',
    message: `Removed employee "${employee.fullName}".`,
    actorId: actor?.id,
  })
  return employee
}

module.exports = { listEmployees, getEmployeeById, addEmployee, updateEmployee, removeEmployee }
