export const EMPLOYEE_STATUS_OPTIONS = ['Active', 'Inactive']

const PHONE_REGEX = /^[0-9+\-\s()]{7,20}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function toEmployeeFormValues(employee) {
  return {
    employeeId: employee?.employeeId ?? '',
    fullName: employee?.fullName ?? '',
    phone: employee?.phone ?? '',
    email: employee?.email ?? '',
    address: employee?.address ?? '',
    designation: employee?.designation ?? '',
    department: employee?.department ?? '',
    status: employee?.status ?? EMPLOYEE_STATUS_OPTIONS[0],
  }
}

export function toEmployeePayload(values) {
  return { ...values }
}

export function validateEmployeeForm(values) {
  const errors = {}
  if (!values.employeeId || !values.employeeId.trim()) {
    errors.employeeId = 'Employee ID is required.'
  }
  if (!values.fullName || values.fullName.trim().length < 3) {
    errors.fullName = 'Full name must be at least 3 characters.'
  }
  if (!values.phone) {
    errors.phone = 'Phone number is required.'
  } else if (!PHONE_REGEX.test(values.phone)) {
    errors.phone = 'Enter a valid phone number.'
  }
  if (!values.email) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_REGEX.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.address) errors.address = 'Address is required.'
  return errors
}
