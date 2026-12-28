import { Box, ThemeProvider } from '@mui/material'
import { useLoginPresenter } from '@/modules/auth/presenters/useLoginPresenter'
import { loginTheme, AUTH_COLORS } from './components/loginTheme'
import VisionCameraIllustration from './components/VisionCameraIllustration'
import LoginFormPanel from './components/LoginFormPanel'

function LoginView() {
  const {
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
  } = useLoginPresenter()

  return (
    <ThemeProvider theme={loginTheme}>
      <Box
        component="main"
        sx={{
          minHeight: '100vh',
          width: '100%',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          backgroundColor: AUTH_COLORS.white,
        }}
      >
        {/* Left Section: 55% width */}
        <Box
          component="section"
          aria-label="Mould Protector AI Showcase"
          sx={{
            width: { xs: '100%', md: '55%' },
            flexShrink: 0,
          }}
        >
          <VisionCameraIllustration />
        </Box>

        {/* Right Section: 45% width */}
        <Box
          component="section"
          aria-label="Sign In Form"
          sx={{
            width: { xs: '100%', md: '45%' },
            flexShrink: 0,
          }}
        >
          <LoginFormPanel
            email={email}
            password={password}
            rememberMe={rememberMe}
            errors={errors}
            formError={formError}
            submitting={submitting}
            onEmailChange={setEmail}
            onPasswordChange={setPassword}
            onRememberMeChange={setRememberMe}
            onSubmit={handleSubmit}
          />
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default LoginView
