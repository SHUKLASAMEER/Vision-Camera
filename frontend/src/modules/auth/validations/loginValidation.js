import { isRequired } from '@/shared/validations/validators'

export function validateLoginForm({ email, password }) {
  const errors = {}
  if (!isRequired(email)) errors.email = 'Email is required.'
  if (!isRequired(password)) errors.password = 'Password is required.'
  return errors
}
