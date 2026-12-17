import { isRequired } from '@/shared/validations/validators'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateLoginForm({ email, password }) {
  const errors = {}
  if (!isRequired(email)) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!isRequired(password)) {
    errors.password = 'Password is required.'
  }

  return errors
}
