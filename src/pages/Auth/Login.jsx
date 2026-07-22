import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '@/layouts/AuthLayout'
import Field from '@/components/common/Field'
import PasswordField from '@/components/auth/PasswordField'
import Button from '@/components/common/Button'
import { useAuth } from '@/hooks/useAuth'
import { ROLE_HOME } from '@/utils/auth'

function Login() {
  const { login, user, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROLE_HOME[user?.roleKey] ?? '/', { replace: true })
    }
  }, [isAuthenticated, user, navigate])

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!email) nextErrors.email = 'Email is required.'
    if (!password) nextErrors.password = 'Password is required.'
    setErrors(nextErrors)
    setFormError('')

    if (Object.keys(nextErrors).length > 0) return

    const result = login(email, password)
    if (!result.success) {
      setFormError(result.error)
      return
    }

    navigate(ROLE_HOME[result.user.roleKey] ?? '/', { replace: true })
  }

  return (
    <AuthLayout>
      <h1 className="text-xl font-bold text-gray-900">Welcome back</h1>
      <p className="mt-1 text-sm text-gray-500">
        Sign in to manage your stock, inventory, and clients.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <Field
          label="Email"
          type="email"
          placeholder="admin@visioncamera.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={errors.email}
        />

        <PasswordField
          label="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
        />

        {formError && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
            {formError}
          </p>
        )}

        <Button type="submit" className="w-full justify-center">
          Login
        </Button>
      </form>
    </AuthLayout>
  )
}

export default Login
