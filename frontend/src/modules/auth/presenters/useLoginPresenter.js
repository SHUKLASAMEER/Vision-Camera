import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/shared/hooks/useAuth'
import { ROLE_HOME } from '@/modules/auth/models/auth.model'
import { validateLoginForm } from '@/modules/auth/validations/loginValidation'

const REMEMBERED_EMAIL_KEY = 'vision_camera_remembered_email'

function getRememberedEmail() {
  try {
    return localStorage.getItem(REMEMBERED_EMAIL_KEY) ?? ''
  } catch {
    return ''
  }
}

export function useLoginPresenter() {
  const { login, user, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [email, setEmailState] = useState(() => getRememberedEmail())
  const [password, setPasswordState] = useState('')
  const [rememberMe, setRememberMe] = useState(() => Boolean(getRememberedEmail()))
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROLE_HOME[user?.roleKey] ?? '/', { replace: true })
    }
  }, [isAuthenticated, user, navigate])

  const setEmail = (value) => {
    setEmailState(value)
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }))
    }
    if (formError) setFormError('')
  }

  const setPassword = (value) => {
    setPasswordState(value)
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }))
    }
    if (formError) setFormError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedEmail = email.trim()
    const nextErrors = validateLoginForm({ email: trimmedEmail, password })
    setErrors(nextErrors)
    setFormError('')

    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    const result = await login(trimmedEmail, password)
    setSubmitting(false)

    if (!result.success) {
      setFormError(result.error)
      return
    }

    try {
      if (rememberMe) {
        localStorage.setItem(REMEMBERED_EMAIL_KEY, trimmedEmail)
      } else {
        localStorage.removeItem(REMEMBERED_EMAIL_KEY)
      }
    } catch {
      // Ignore storage errors if localStorage is restricted.
    }

    navigate(ROLE_HOME[result.user.roleKey] ?? '/', { replace: true })
  }

  return {
    email,
    password,
    rememberMe,
    errors,
    formError,
    submitting,
    setEmail,
    setPassword,
    setRememberMe,
    handleSubmit,
  }
}
