const employeeService = require('../services/employee.service')

function getEmployees(query) {
  return employeeService.listEmployees(query)
}

function getEmployeeById(id) {
  return employeeService.getEmployeeById(id)
}

function createEmployee(payload, actor) {
  return employeeService.addEmployee(payload, actor)
}

function updateEmployee(id, payload, actor) {
  return employeeService.updateEmployee(id, payload, actor)
}

function deleteEmployee(id, actor) {
  return employeeService.removeEmployee(id, actor)
}

module.exports = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
}
