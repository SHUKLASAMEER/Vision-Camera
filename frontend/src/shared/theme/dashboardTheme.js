import { createTheme } from '@mui/material/styles'

export const DASHBOARD_COLORS = {
  paheejBlue: '#1C5E7E',
  paheejBlueLight: '#E8F2F7',
  primaryOrange: '#F97316',
  warmOrange: '#FB923C',
  softOrange: '#FFF7ED',
  charcoal: '#171717',
  slateText: '#475569',
  mutedText: '#64748B',
  canvas: '#F8FAFC',
  surface: '#FFFFFF',
  border: '#E2E8F0',
  success: '#10B981',
  successBg: '#ECFDF5',
  warning: '#F59E0B',
  warningBg: '#FFFBEB',
  danger: '#EF4444',
  dangerBg: '#FEF2F2',
}

export const dashboardTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: DASHBOARD_COLORS.primaryOrange,
      light: DASHBOARD_COLORS.warmOrange,
      dark: '#EA580C',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: DASHBOARD_COLORS.paheejBlue,
      light: '#2A7DA5',
      dark: '#14465E',
      contrastText: '#FFFFFF',
    },
    background: {
      default: DASHBOARD_COLORS.canvas,
      paper: DASHBOARD_COLORS.surface,
    },
    text: {
      primary: DASHBOARD_COLORS.charcoal,
      secondary: DASHBOARD_COLORS.mutedText,
    },
    divider: DASHBOARD_COLORS.border,
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: `'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`,
  },
  components: {
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: `1px solid ${DASHBOARD_COLORS.border}`,
          backgroundColor: DASHBOARD_COLORS.surface,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 10,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 8,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: DASHBOARD_COLORS.surface,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: DASHBOARD_COLORS.border,
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#CBD5E1',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: DASHBOARD_COLORS.primaryOrange,
            borderWidth: '1.5px',
          },
        },
      },
    },
  },
})
