const { createTableRepository } = require('../db/tableRepository')
const { createEmployee } = require('../models/employee.model')

const repository = createTableRepository({
  table: 'employees',
  create: createEmployee,
  columns: {
    employeeId: ['employee_id', 'text'],
    fullName: ['full_name', 'text'],
    phone: ['phone', 'text'],
    email: ['email', 'text'],
    address: ['address', 'text'],
    designation: ['designation', 'text'],
    department: ['department', 'text'],
    status: ['status', 'text'],
    createdAt: ['created_at', 'date'],
    updatedAt: ['updated_at', 'date'],
  },
})

async function findByText(field, value) {
  if (!value) return null
  const target = String(value).toLowerCase()
  const employees = await repository.getAll()
  return employees.find((employee) => employee[field].toLowerCase() === target) ?? null
}

module.exports = {
  ...repository,
  getByEmail: (email) => findByText('email', email),
  getByEmployeeId: (employeeId) => findByText('employeeId', employeeId),
}
