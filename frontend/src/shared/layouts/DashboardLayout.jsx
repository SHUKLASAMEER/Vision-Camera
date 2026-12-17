import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Box, ThemeProvider } from '@mui/material'
import Sidebar from '@/shared/components/Sidebar'
import Navbar from '@/shared/components/Navbar'
import { getPageTitle, getNavItems, ROLE_BASE_PATH } from '@/shared/constants/navigation'
import { useAuth } from '@/shared/hooks/useAuth'
import { dashboardTheme, DASHBOARD_COLORS } from '@/shared/theme/dashboardTheme'

function DashboardLayout() {
  const { pathname } = useLocation()
  const { user } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const basePath = ROLE_BASE_PATH[user?.roleKey] ?? ''
  const navItems = getNavItems(basePath, user?.roleKey)
  const title = getPageTitle(pathname, basePath, user?.roleKey)

  useEffect(() => {
    document.title = title ? `${title} · Paheej Vision Camera` : 'Paheej Vision Camera'
  }, [title])

  return (
    <ThemeProvider theme={dashboardTheme}>
      <Box
        sx={{
          display: 'flex',
          minHeight: '100vh',
          backgroundColor: DASHBOARD_COLORS.canvas,
        }}
      >
        <Sidebar
          navItems={navItems}
          mobileOpen={mobileOpen}
          onMobileClose={() => setMobileOpen(false)}
        />

        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Navbar
            title={title}
            navItems={navItems}
            onMenuClick={() => setMobileOpen(true)}
          />

          <Box
            component="main"
            sx={{
              flex: 1,
              px: { xs: 2, sm: 3, lg: 4 },
              py: { xs: 2.5, sm: 3.5 },
              maxWidth: 1440,
              width: '100%',
              mx: 'auto',
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default DashboardLayout
