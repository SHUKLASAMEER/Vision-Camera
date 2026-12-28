export function getEmployeeStats(employees) {
  const inactiveCount = employees.filter((employee) => employee.status === 'Inactive').length
  return [
    { label: 'Employees', value: employees.length },
    { label: 'Active', value: employees.length - inactiveCount },
    { label: 'Inactive', value: inactiveCount },
  ]
}
