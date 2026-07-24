function createEmployee({
  id,
  employeeId,
  fullName,
  phone,
  email,
  address,
  designation = '',
  department = '',
  status = 'Active',
  createdAt,
  updatedAt,
}) {
  const now = new Date().toISOString()
  return {
    id,
    employeeId,
    fullName,
    phone,
    email,
    address,
    designation,
    department,
    status,
    createdAt: createdAt ?? now,
    updatedAt: updatedAt ?? now,
  }
}

module.exports = { createEmployee }
