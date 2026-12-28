import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AppBar,
  Autocomplete,
  Avatar,
  Box,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  ListItemIcon,
  Menu,
  MenuItem,
  TextField,
  Toolbar,
  Typography,
} from '@mui/material'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import NorthEastRoundedIcon from '@mui/icons-material/NorthEastRounded'
import NotificationBell from '@/shared/components/NotificationBell'
import { useAuth } from '@/shared/hooks/useAuth'
import { DASHBOARD_COLORS } from '@/shared/theme/dashboardTheme'

function getInitials(name) {
  if (!name) return 'U'
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function Navbar({ title = '', navItems = [], onMenuClick }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [searchValue, setSearchValue] = useState(null)
  const [menuAnchor, setMenuAnchor] = useState(null)

  const quickLinks = useMemo(() => {
    const items = []
    for (const item of navItems) {
      if (item.children?.length) {
        for (const child of item.children) {
          items.push({
            label: child.label,
            group: item.label,
            path: child.path,
          })
        }
      } else {
        items.push({
          label: item.label,
          group: 'Workspace',
          path: item.path,
        })
      }
    }
    return items
  }, [navItems])

  const handleLogout = async () => {
    setMenuAnchor(null)
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${DASHBOARD_COLORS.border}`,
        color: DASHBOARD_COLORS.charcoal,
      }}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 64, md: 70 },
          px: { xs: 2, sm: 3, lg: 4 },
          gap: { xs: 1.5, sm: 2.5 },
        }}
      >
        {/* Mobile Sidebar Toggle */}
        <IconButton
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          sx={{
            display: { xs: 'inline-flex', md: 'none' },
            borderRadius: '10px',
            border: `1px solid ${DASHBOARD_COLORS.border}`,
            color: DASHBOARD_COLORS.charcoal,
          }}
        >
          <MenuRoundedIcon />
        </IconButton>

        {/* Current Section Pill */}
        {title && (
          <Chip
            label={title}
            size="small"
            sx={{
              display: { xs: 'none', lg: 'inline-flex' },
              backgroundColor: DASHBOARD_COLORS.paheejBlueLight,
              color: DASHBOARD_COLORS.paheejBlue,
              fontSize: '0.75rem',
              fontWeight: 700,
              height: 28,
            }}
          />
        )}

        {/* Quick Navigation Search */}
        <Box sx={{ flex: 1, minWidth: 0, maxWidth: 420 }}>
          <Autocomplete
            size="small"
            sx={{
              '& .MuiAutocomplete-inputRoot': { pr: { xs: '8px !important', sm: undefined } },
              '& .MuiAutocomplete-endAdornment': { display: { xs: 'none', sm: 'flex' } },
            }}
            options={quickLinks}
            value={searchValue}
            groupBy={(option) => option.group}
            getOptionLabel={(option) => option.label}
            onChange={(_, option) => {
              if (option?.path) {
                navigate(option.path)
                setSearchValue(null)
              }
            }}
            renderOption={(props, option) => {
              const { key, ...rest } = props
              return (
                <Box
                  component="li"
                  key={key}
                  {...rest}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.85rem',
                  }}
                >
                  <span>{option.label}</span>
                  <NorthEastRoundedIcon sx={{ fontSize: 15, color: '#94A3B8' }} />
                </Box>
              )
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Jump to page"
                slotProps={{
                  ...params.slotProps,
                  input: {
                    ...params.slotProps.input,
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchRoundedIcon sx={{ fontSize: 19, color: '#94A3B8', ml: 0.5 }} />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
          />
        </Box>

        {/* Right Controls */}
        <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.75 } }}>
          <NotificationBell />

          <Box
            onClick={(event) => setMenuAnchor(event.currentTarget)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                setMenuAnchor(event.currentTarget)
              }
            }}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              px: { xs: 0.75, sm: 1.25 },
              py: 0.6,
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'background-color 0.15s ease',
              '&:hover': { backgroundColor: DASHBOARD_COLORS.canvas },
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                fontSize: '0.82rem',
                fontWeight: 700,
                background: `linear-gradient(135deg, ${DASHBOARD_COLORS.paheejBlue} 0%, #2A7DA5 100%)`,
              }}
            >
              {getInitials(user?.name)}
            </Avatar>

            <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'left' }}>
              <Typography
                sx={{
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  color: DASHBOARD_COLORS.charcoal,
                  lineHeight: 1.2,
                }}
              >
                {user?.name}
              </Typography>
              <Typography
                sx={{
                  fontSize: '0.72rem',
                  color: DASHBOARD_COLORS.mutedText,
                  lineHeight: 1.25,
                }}
              >
                {user?.role}
              </Typography>
            </Box>

            <KeyboardArrowDownRoundedIcon
              sx={{ display: { xs: 'none', sm: 'block' }, fontSize: 18, color: '#94A3B8' }}
            />
          </Box>

          <Menu
            anchorEl={menuAnchor}
            open={Boolean(menuAnchor)}
            onClose={() => setMenuAnchor(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            slotProps={{
              paper: {
                sx: {
                  mt: 1,
                  minWidth: 210,
                  borderRadius: '12px',
                  border: `1px solid ${DASHBOARD_COLORS.border}`,
                  boxShadow: '0 16px 32px -12px rgba(15, 23, 42, 0.15)',
                },
              },
            }}
          >
            <Box sx={{ px: 2, py: 1.25 }}>
              <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: DASHBOARD_COLORS.charcoal }}>
                {user?.name}
              </Typography>
              <Typography sx={{ fontSize: '0.75rem', color: DASHBOARD_COLORS.mutedText }}>
                {user?.email}
              </Typography>
            </Box>
            <Divider />
            <MenuItem
              onClick={handleLogout}
              sx={{
                mt: 0.5,
                mx: 0.75,
                borderRadius: '8px',
                fontSize: '0.85rem',
                color: DASHBOARD_COLORS.danger,
              }}
            >
              <ListItemIcon sx={{ minWidth: 30, color: DASHBOARD_COLORS.danger }}>
                <LogoutRoundedIcon fontSize="small" />
              </ListItemIcon>
              Sign out
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
