import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  Box,
  Collapse,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material'
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import { NAV_ITEMS } from '@/shared/constants/navigation'
import { useAuth } from '@/shared/hooks/useAuth'
import { DASHBOARD_COLORS } from '@/shared/theme/dashboardTheme'
import paheejLogo from '@/assets/images/paheej-logo.png'

export const DRAWER_WIDTH = 264

function isChildActive(item, pathname) {
  return item.children?.some((child) => pathname === child.path)
}

function SidebarContent({ navItems, mobile, onClose }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [expanded, setExpanded] = useState(() =>
    navItems
      .filter((item) => item.children && isChildActive(item, pathname))
      .map((item) => item.path),
  )

  const handleLogout = async () => {
    await logout()
    if (mobile && onClose) onClose()
    navigate('/login', { replace: true })
  }

  const toggleExpanded = (path) => {
    setExpanded((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path],
    )
  }

  const handleNavClick = () => {
    if (mobile && onClose) onClose()
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: DASHBOARD_COLORS.surface,
      }}
    >
      {/* Brand Header */}
      <Box
        sx={{
          px: 2.5,
          py: 2.25,
          display: 'flex',
          flexDirection: 'column',
          gap: 0.5,
          borderBottom: `1px solid ${DASHBOARD_COLORS.border}`,
        }}
      >
        <Box
          component="img"
          src={paheejLogo}
          alt="Paheej Machinery"
          sx={{
            height: 36,
            width: 'auto',
            objectFit: 'contain',
            alignSelf: 'flex-start',
            userSelect: 'none',
          }}
        />
        <Typography
          sx={{
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: DASHBOARD_COLORS.paheejBlue,
          }}
        >
          Mould Protector Console
        </Typography>
      </Box>

      {/* Navigation List */}
      <Box sx={{ flex: 1, overflowY: 'auto', px: 1.5, py: 2 }}>
        <Typography
          sx={{
            px: 1.5,
            mb: 1,
            fontSize: '0.68rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#94A3B8',
          }}
        >
          Operations
        </Typography>

        <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          {navItems.map((item) => {
            const Icon = item.icon
            const hasChildren = Boolean(item.children)
            const active = hasChildren
              ? isChildActive(item, pathname)
              : pathname === item.path
            const isOpen = expanded.includes(item.path)

            if (!hasChildren) {
              return (
                <ListItemButton
                  key={item.path}
                  component={NavLink}
                  to={item.path}
                  onClick={handleNavClick}
                  sx={{
                    borderRadius: '11px',
                    px: 1.5,
                    py: 1.1,
                    color: active ? '#FFFFFF' : DASHBOARD_COLORS.slateText,
                    background: active
                      ? `linear-gradient(135deg, ${DASHBOARD_COLORS.primaryOrange} 0%, ${DASHBOARD_COLORS.warmOrange} 100%)`
                      : 'transparent',
                    boxShadow: active
                      ? '0 8px 18px -6px rgba(249, 115, 22, 0.45)'
                      : 'none',
                    '&:hover': {
                      backgroundColor: active ? undefined : '#F8FAFC',
                      color: active ? '#FFFFFF' : DASHBOARD_COLORS.charcoal,
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 34,
                      color: active ? '#FFFFFF' : '#64748B',
                    }}
                  >
                    <Icon size={18} />
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    slotProps={{
                      primary: {
                        sx: {
                          fontSize: '0.875rem',
                          fontWeight: active ? 600 : 500,
                        },
                      },
                    }}
                  />
                </ListItemButton>
              )
            }

            return (
              <Box key={item.path}>
                <ListItemButton
                  onClick={() => toggleExpanded(item.path)}
                  sx={{
                    borderRadius: '11px',
                    px: 1.5,
                    py: 1.1,
                    color: active ? '#FFFFFF' : DASHBOARD_COLORS.slateText,
                    background: active
                      ? `linear-gradient(135deg, ${DASHBOARD_COLORS.primaryOrange} 0%, ${DASHBOARD_COLORS.warmOrange} 100%)`
                      : 'transparent',
                    boxShadow: active
                      ? '0 8px 18px -6px rgba(249, 115, 22, 0.45)'
                      : 'none',
                    '&:hover': {
                      backgroundColor: active ? undefined : '#F8FAFC',
                      color: active ? '#FFFFFF' : DASHBOARD_COLORS.charcoal,
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 34,
                      color: active ? '#FFFFFF' : '#64748B',
                    }}
                  >
                    <Icon size={18} />
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    slotProps={{
                      primary: {
                        sx: {
                          fontSize: '0.875rem',
                          fontWeight: active ? 600 : 500,
                        },
                      },
                    }}
                  />
                  <ExpandMoreRoundedIcon
                    sx={{
                      fontSize: 18,
                      color: active ? '#FFFFFF' : '#94A3B8',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </ListItemButton>

                <Collapse in={isOpen} timeout="auto" unmountOnExit>
                  <List
                    disablePadding
                    sx={{
                      mt: 0.5,
                      ml: 2.25,
                      pl: 1.25,
                      borderLeft: `1.5px solid ${DASHBOARD_COLORS.border}`,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 0.25,
                    }}
                  >
                    {item.children.map((child) => {
                      const ChildIcon = child.icon
                      const childActive = pathname === child.path
                      return (
                        <ListItemButton
                          key={child.path}
                          component={NavLink}
                          to={child.path}
                          onClick={handleNavClick}
                          sx={{
                            borderRadius: '9px',
                            px: 1.25,
                            py: 0.85,
                            color: childActive
                              ? DASHBOARD_COLORS.primaryOrange
                              : DASHBOARD_COLORS.mutedText,
                            backgroundColor: childActive
                              ? DASHBOARD_COLORS.softOrange
                              : 'transparent',
                            '&:hover': {
                              backgroundColor: childActive
                                ? DASHBOARD_COLORS.softOrange
                                : '#F8FAFC',
                              color: childActive
                                ? DASHBOARD_COLORS.primaryOrange
                                : DASHBOARD_COLORS.charcoal,
                            },
                          }}
                        >
                          <ListItemIcon
                            sx={{
                              minWidth: 28,
                              color: childActive
                                ? DASHBOARD_COLORS.primaryOrange
                                : '#94A3B8',
                            }}
                          >
                            <ChildIcon size={15} />
                          </ListItemIcon>
                          <ListItemText
                            primary={child.label}
                            slotProps={{
                              primary: {
                                sx: {
                                  fontSize: '0.835rem',
                                  fontWeight: childActive ? 600 : 500,
                                },
                              },
                            }}
                          />
                        </ListItemButton>
                      )
                    })}
                  </List>
                </Collapse>
              </Box>
            )
          })}
        </List>
      </Box>

      {/* Bottom Logout Section */}
      <Divider />
      <Box sx={{ p: 1.5 }}>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: '10px',
            px: 1.5,
            py: 1,
            color: DASHBOARD_COLORS.slateText,
            '&:hover': {
              backgroundColor: DASHBOARD_COLORS.dangerBg,
              color: DASHBOARD_COLORS.danger,
              '& .MuiListItemIcon-root': {
                color: DASHBOARD_COLORS.danger,
              },
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 34, color: '#64748B' }}>
            <LogoutRoundedIcon sx={{ fontSize: 19 }} />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            slotProps={{
              primary: {
                sx: { fontSize: '0.875rem', fontWeight: 500 },
              },
            }}
          />
        </ListItemButton>
      </Box>
    </Box>
  )
}

function Sidebar({ navItems = NAV_ITEMS, mobileOpen = false, onMobileClose }) {
  return (
    <Box
      component="nav"
      aria-label="Sidebar navigation"
      sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}
    >
      {/* Mobile Temporary Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            borderRight: `1px solid ${DASHBOARD_COLORS.border}`,
          },
        }}
      >
        <SidebarContent navItems={navItems} mobile onClose={onMobileClose} />
      </Drawer>

      {/* Desktop Permanent Drawer */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            borderRight: `1px solid ${DASHBOARD_COLORS.border}`,
          },
        }}
      >
        <SidebarContent navItems={navItems} />
      </Drawer>
    </Box>
  )
}

export default Sidebar
