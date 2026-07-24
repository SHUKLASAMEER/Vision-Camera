function createEmployee({
  id,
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
    employeeCode: `EMP${String(id).padStart(3, '0')}`,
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
