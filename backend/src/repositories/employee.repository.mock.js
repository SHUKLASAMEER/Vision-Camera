const employeesSeed = require('../mock/employees.mock')
const { createEmployee } = require('../models/employee.model')
const { createIdGenerator } = require('../utils/idGenerator')

let employees = [...employeesSeed]
const nextId = createIdGenerator(employees)

function getAll() {
  return employees
}

function getById(id) {
  return employees.find((employee) => employee.id === Number(id)) || null
}

function getByEmail(email) {
  if (!email) return null
  return (
    employees.find((employee) => employee.email.toLowerCase() === String(email).toLowerCase()) ||
    null
  )
}

function getByEmployeeId(employeeId) {
  if (!employeeId) return null
  return (
    employees.find(
      (employee) => employee.employeeId.toLowerCase() === String(employeeId).toLowerCase(),
    ) || null
  )
}

function add(payload) {
  const employee = createEmployee({ id: nextId(), ...payload })
  employees.push(employee)
  return employee
}

function update(id, patch) {
  const index = employees.findIndex((employee) => employee.id === Number(id))
  if (index === -1) return null

  const updated = createEmployee({
    ...employees[index],
    ...patch,
    id: employees[index].id,
    createdAt: employees[index].createdAt,
    updatedAt: new Date().toISOString(),
  })
  employees[index] = updated
  return updated
}

function remove(id) {
  const index = employees.findIndex((employee) => employee.id === Number(id))
  if (index === -1) return null

  const [removed] = employees.splice(index, 1)
  return removed
}

module.exports = { getAll, getById, getByEmail, getByEmployeeId, add, update, remove }
