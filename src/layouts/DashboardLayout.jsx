import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from '@/components/common/Sidebar'
import Navbar from '@/components/common/Navbar'
import TopTitleBar from '@/components/common/TopTitleBar'
import { getPageTitle } from '@/constants/navigation'

function DashboardLayout() {
  const { pathname } = useLocation()
  const title = getPageTitle(pathname)

  return (
    <div className="flex h-screen flex-col">
      <TopTitleBar title={title} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Navbar userName="Anjali Sharma" userRole="Admin Manager" />
          <main className="flex-1 overflow-y-auto bg-white px-8 py-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout
