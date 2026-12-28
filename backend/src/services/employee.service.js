const employeeRepository = require('../repositories/employee.repository')
const clientRepository = require('../repositories/client.repository')
const { transactional } = require('../db/pool')
const { notify } = require('../services/notify')
const { applySearch } = require('../utils/queryHelpers')

const SEARCH_FIELDS = ['fullName', 'email', 'phone']

function badRequestError(message) {
  const error = new Error(message)
  error.statusCode = 400
  return error
}

async function listEmployees(query = {}) {
  const { q } = query
  return applySearch(await employeeRepository.getAll(), SEARCH_FIELDS, q)
}

async function getEmployeeById(id) {
  return employeeRepository.getById(id)
}

async function assertEmailAvailable(email, excludeId) {
  const existing = await employeeRepository.getByEmail(email)
  if (existing && existing.id !== Number(excludeId)) {
    throw badRequestError('An employee with this email already exists.')
  }
}

async function assertEmployeeIdAvailable(employeeId, excludeId) {
  const existing = await employeeRepository.getByEmployeeId(employeeId)
  if (existing && existing.id !== Number(excludeId)) {
    throw badRequestError('Employee ID already exists.')
  }
}

async function addEmployee(payload, actor) {
  await assertEmployeeIdAvailable(payload.employeeId)
  await assertEmailAvailable(payload.email)
  const employee = await employeeRepository.add(payload)
  await notify({
    type: 'employee.created',
    title: 'Employee Added',
    message: `Employee "${employee.fullName}" has been added.`,
    actorId: actor?.id,
  })
  return employee
}

async function updateEmployee(id, payload, actor) {
  if (payload.employeeId) await assertEmployeeIdAvailable(payload.employeeId, id)
  if (payload.email) await assertEmailAvailable(payload.email, id)
  const employee = await employeeRepository.update(id, payload)
  if (!employee) return null
  await notify({
    type: 'employee.updated',
    title: 'Employee Updated',
    message: `Updated employee details for "${employee.fullName}".`,
    actorId: actor?.id,
  })
  return employee
}

// Employees referenced by a client's `assignTo` field are in use — block the
// delete rather than leaving clients pointing at a removed employee.
async function removeEmployee(id, actor) {
  const employee = await employeeRepository.getById(id)
  if (!employee) return null

  const clients = await clientRepository.getAll()
  const isAssigned = clients.some((client) => client.assignTo === employee.fullName)
  if (isAssigned) {
    throw badRequestError(
      'This employee is assigned to one or more clients and cannot be deleted.',
    )
  }

  await employeeRepository.remove(id)
  await notify({
    type: 'employee.deleted',
    title: 'Employee Deleted',
    message: `Removed employee "${employee.fullName}".`,
    actorId: actor?.id,
  })
  return employee
}

module.exports = {
  listEmployees,
  getEmployeeById,
  addEmployee: transactional(addEmployee),
  updateEmployee: transactional(updateEmployee),
  removeEmployee: transactional(removeEmployee),
}
