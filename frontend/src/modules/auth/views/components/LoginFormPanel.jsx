import { useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link,
  TextField,
  Typography,
} from '@mui/material'
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { motion } from 'framer-motion'
import VisionLogo from './VisionLogo'
import { AUTH_COLORS } from './loginTheme'

function LoginFormPanel({
  email,
  password,
  rememberMe,
  errors,
  formError,
  submitting,
  onEmailChange,
  onPasswordChange,
  onRememberMeChange,
  onSubmit,
}) {
  const [showPassword, setShowPassword] = useState(false)
  const [forgotOpen, setForgotOpen] = useState(false)

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        minHeight: { md: '100vh' },
        backgroundColor: AUTH_COLORS.white,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: { xs: 3, sm: 6, lg: 7 },
        py: { xs: 3.5, md: 6 },
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: '100%', maxWidth: 400 }}
      >
        {/* Brand Logo */}
        <Box sx={{ mb: 4.5 }}>
          <VisionLogo />
        </Box>

        {/* Heading & Supporting Copy */}
        <Typography
          component="h1"
          sx={{
            fontSize: { xs: '1.65rem', sm: '1.875rem' },
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: AUTH_COLORS.charcoal,
            lineHeight: 1.2,
          }}
        >
          Welcome Back
        </Typography>
        <Typography
          sx={{
            mt: 1,
            fontSize: '0.9375rem',
            color: AUTH_COLORS.secondaryText,
            lineHeight: 1.55,
          }}
        >
          Sign in to manage Paheej Mould Protector systems, client deployments, and inventory.
        </Typography>

        {/* Login Form */}
        <Box component="form" onSubmit={onSubmit} noValidate sx={{ mt: 4 }}>
          <Box sx={{ mb: 2.5 }}>
            <Typography
              component="label"
              htmlFor="login-email"
              sx={{
                display: 'block',
                mb: 0.9,
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: AUTH_COLORS.charcoal,
              }}
            >
              Email Address
            </Typography>
            <TextField
              id="login-email"
              fullWidth
              type="email"
              autoComplete="email"
              placeholder="admin@visioncamera.com"
              value={email}
              onChange={(event) => onEmailChange(event.target.value)}
              error={Boolean(errors.email)}
              helperText={errors.email}
              disabled={submitting}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <MailOutlineRoundedIcon
                        sx={{
                          fontSize: 20,
                          color: errors.email ? '#EF4444' : '#A3A3A3',
                        }}
                      />
                    </InputAdornment>
                  ),
                },
                formHelperText: {
                  sx: { mx: 0.25, mt: 0.6, fontSize: '0.75rem' },
                },
              }}
            />
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography
              component="label"
              htmlFor="login-password"
              sx={{
                display: 'block',
                mb: 0.9,
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: AUTH_COLORS.charcoal,
              }}
            >
              Password
            </Typography>
            <TextField
              id="login-password"
              fullWidth
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => onPasswordChange(event.target.value)}
              error={Boolean(errors.password)}
              helperText={errors.password}
              disabled={submitting}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon
                        sx={{
                          fontSize: 20,
                          color: errors.password ? '#EF4444' : '#A3A3A3',
                        }}
                      />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                        size="small"
                        disabled={submitting}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        sx={{
                          color: '#737373',
                          '&:hover': {
                            color: AUTH_COLORS.charcoal,
                            backgroundColor: 'rgba(249, 115, 22, 0.08)',
                          },
                        }}
                      >
                        {showPassword ? (
                          <VisibilityOffOutlinedIcon sx={{ fontSize: 19 }} />
                        ) : (
                          <VisibilityOutlinedIcon sx={{ fontSize: 19 }} />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
                formHelperText: {
                  sx: { mx: 0.25, mt: 0.6, fontSize: '0.75rem' },
                },
              }}
            />
          </Box>

          {/* Remember Me & Forgot Password */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 3,
              gap: 1,
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={rememberMe}
                  onChange={(event) => onRememberMeChange(event.target.checked)}
                  disabled={submitting}
                />
              }
              label={
                <Typography
                  sx={{
                    fontSize: '0.835rem',
                    color: AUTH_COLORS.secondaryText,
                    userSelect: 'none',
                  }}
                >
                  Remember me
                </Typography>
              }
              sx={{ ml: -0.75 }}
            />

            <Link
              component="button"
              type="button"
              underline="hover"
              onClick={() => setForgotOpen(true)}
              sx={{
                fontSize: '0.835rem',
                fontWeight: 600,
                color: AUTH_COLORS.primaryOrange,
                cursor: 'pointer',
                '&:hover': {
                  color: '#EA580C',
                },
              }}
            >
              Forgot Password?
            </Link>
          </Box>

          {/* Authentication Error Feedback */}
          {formError && (
            <Alert
              severity="error"
              sx={{
                mb: 2.5,
                borderRadius: '12px',
                fontSize: '0.8125rem',
                alignItems: 'center',
              }}
            >
              {formError}
            </Alert>
          )}

          {/* Gradient Orange Login Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disableElevation
            disabled={submitting}
            endIcon={
              !submitting && <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            }
            sx={{
              py: 1.55,
              fontSize: '0.95rem',
              fontWeight: 600,
              color: AUTH_COLORS.white,
              borderRadius: '12px',
              background: `linear-gradient(135deg, ${AUTH_COLORS.primaryOrange} 0%, ${AUTH_COLORS.warmOrange} 100%)`,
              boxShadow: '0 10px 24px -8px rgba(249, 115, 22, 0.55)',
              transition: 'transform 0.18s ease, box-shadow 0.2s ease, opacity 0.2s ease',
              '&:hover': {
                background: `linear-gradient(135deg, #EA580C 0%, ${AUTH_COLORS.primaryOrange} 100%)`,
                boxShadow: '0 14px 28px -8px rgba(249, 115, 22, 0.6)',
                transform: 'translateY(-1px)',
              },
              '&:active': {
                transform: 'translateY(0)',
              },
              '&.Mui-disabled': {
                color: 'rgba(255, 255, 255, 0.88)',
                background: `linear-gradient(135deg, ${AUTH_COLORS.warmOrange} 0%, ${AUTH_COLORS.amber} 100%)`,
                opacity: 0.85,
              },
            }}
          >
            {submitting ? (
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25 }}>
                <CircularProgress size={18} thickness={5} sx={{ color: '#FFFFFF' }} />
                <span>Signing in...</span>
              </Box>
            ) : (
              'Login'
            )}
          </Button>
        </Box>
      </motion.div>

      {/* Forgot Password Guidance Dialog */}
      <Dialog
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: '16px',
              p: 0.5,
            },
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, fontSize: '1.1rem', color: AUTH_COLORS.charcoal }}>
          Reset your password
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ fontSize: '0.9rem', color: AUTH_COLORS.secondaryText, lineHeight: 1.6 }}>
            Account credentials are managed by your Mould Protector workspace administrator.
            Please contact your system admin to issue a password reset for your account.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={() => setForgotOpen(false)}
            variant="contained"
            disableElevation
            sx={{
              backgroundColor: AUTH_COLORS.primaryOrange,
              color: AUTH_COLORS.white,
              borderRadius: '10px',
              px: 2.5,
              '&:hover': { backgroundColor: '#EA580C' },
            }}
          >
            Got it
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default LoginFormPanel
