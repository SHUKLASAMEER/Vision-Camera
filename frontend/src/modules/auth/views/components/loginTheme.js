import { createTheme } from '@mui/material/styles'

export const AUTH_COLORS = {
  charcoal: '#171717',
  primaryOrange: '#F97316',
  warmOrange: '#FB923C',
  amber: '#FDBA74',
  softBackground: '#FFF7ED',
  white: '#FFFFFF',
  secondaryText: '#737373',
  border: '#E5E5E5',
  borderHover: '#D4D4D4',
  inputBackground: '#FAFAFA',
}

export const loginTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: AUTH_COLORS.primaryOrange,
      light: AUTH_COLORS.warmOrange,
      dark: '#EA580C',
      contrastText: AUTH_COLORS.white,
    },
    text: {
      primary: AUTH_COLORS.charcoal,
      secondary: AUTH_COLORS.secondaryText,
    },
    background: {
      default: AUTH_COLORS.white,
      paper: AUTH_COLORS.white,
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: `'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`,
  },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: AUTH_COLORS.white,
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: AUTH_COLORS.border,
            borderWidth: '1px',
            transition: 'border-color 0.2s ease',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: AUTH_COLORS.borderHover,
          },
          '&.Mui-focused': {
            boxShadow: '0 0 0 4px rgba(249, 115, 22, 0.12)',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: AUTH_COLORS.primaryOrange,
              borderWidth: '1.5px',
            },
          },
          '&.Mui-error.Mui-focused': {
            boxShadow: '0 0 0 4px rgba(239, 68, 68, 0.1)',
          },
        },
        input: {
          paddingTop: '13px',
          paddingBottom: '13px',
          fontSize: '0.9375rem',
          color: AUTH_COLORS.charcoal,
          '&::placeholder': {
            color: '#A3A3A3',
            opacity: 1,
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: '#D4D4D4',
          borderRadius: 6,
          '&.Mui-checked': {
            color: AUTH_COLORS.primaryOrange,
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 12,
        },
      },
    },
  },
})
