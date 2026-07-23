import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from '@/shared/components/Sidebar'
import Navbar from '@/shared/components/Navbar'
import TopTitleBar from '@/shared/components/TopTitleBar'
import { getPageTitle, getNavItems, ROLE_BASE_PATH } from '@/shared/constants/navigation'
import { useAuth } from '@/shared/hooks/useAuth'

function DashboardLayout() {
  const { pathname } = useLocation()
  const { user } = useAuth()
  const basePath = ROLE_BASE_PATH[user?.roleKey] ?? ''
  const navItems = getNavItems(basePath, user?.roleKey)
  const title = getPageTitle(pathname, basePath, user?.roleKey)

  return (
    <div className="flex h-screen flex-col">
      <TopTitleBar title={title} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar navItems={navItems} />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-y-auto bg-white px-8 py-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout
