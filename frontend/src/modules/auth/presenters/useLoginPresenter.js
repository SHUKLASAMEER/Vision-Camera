import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/shared/hooks/useAuth'
import { ROLE_HOME } from '@/modules/auth/models/auth.model'
import { validateLoginForm } from '@/modules/auth/validations/loginValidation'

export function useLoginPresenter() {
  const { login, user, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROLE_HOME[user?.roleKey] ?? '/', { replace: true })
    }
  }, [isAuthenticated, user, navigate])

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = validateLoginForm({ email, password })
    setErrors(nextErrors)
    setFormError('')

    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    const result = await login(email, password)
    setSubmitting(false)

    if (!result.success) {
      setFormError(result.error)
      return
    }

    navigate(ROLE_HOME[result.user.roleKey] ?? '/', { replace: true })
  }

  return {
    email,
    password,
    errors,
    formError,
    submitting,
    setEmail,
    setPassword,
    handleSubmit,
  }
}
