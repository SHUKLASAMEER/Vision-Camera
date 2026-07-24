const { createEmployee } = require('../models/employee.model')

const employees = [
  {
    fullName: 'Sameer Shukla',
    phone: '+91 79851-37542',
    email: 'sameer@vedxsolution.com',
    address: 'B, 21 Makarba, Ahmedabad, Gujarat',
    designation: 'Junior Full Stack Developer',
    department: 'Development',
    status: 'Active',
  },
  {
    fullName: 'Anjali Sharma',
    phone: '+91 98765-43210',
    email: 'anjali@vedxsolution.com',
    address: 'C, 12 Satellite, Ahmedabad, Gujarat',
    designation: 'Developer',
    department: 'Development',
    status: 'Active',
  },
  {
    fullName: 'Vivek Patel',
    phone: '+91 91235-06899',
    email: 'vivek@vedxsolution.com',
    address: 'A, 5 Vastrapur, Ahmedabad, Gujarat',
    designation: 'Sales Executive',
    department: 'Sales',
    status: 'Active',
  },
].map((employee, index) => createEmployee({ id: index + 1, ...employee }))

module.exports = employees
