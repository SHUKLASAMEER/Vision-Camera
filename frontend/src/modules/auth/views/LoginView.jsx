import AuthLayout from '@/shared/layouts/AuthLayout'
import Field from '@/shared/components/Field'
import PasswordField from '@/shared/components/auth/PasswordField'
import Button from '@/shared/components/Button'
import { useLoginPresenter } from '@/modules/auth/presenters/useLoginPresenter'

function LoginView() {
  const {
    email,
    password,
    errors,
    formError,
    submitting,
    setEmail,
    setPassword,
    handleSubmit,
  } = useLoginPresenter()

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
          disabled={submitting}
        />

        <PasswordField
          label="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          disabled={submitting}
        />

        {formError && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
            {formError}
          </p>
        )}

        <Button type="submit" className="w-full justify-center" loading={submitting}>
          Login
        </Button>
      </form>
    </AuthLayout>
  )
}

export default LoginView
