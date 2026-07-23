import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Hexagon, ChevronDown, LogOut } from 'lucide-react'
import { NAV_ITEMS } from '@/shared/constants/navigation'
import { useAuth } from '@/shared/hooks/useAuth'

function isChildActive(item, pathname) {
  return item.children?.some((child) => pathname === child.path)
}

function Sidebar({ navItems = NAV_ITEMS }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [expanded, setExpanded] = useState(() =>
    navItems.filter((item) => item.children && isChildActive(item, pathname)).map(
      (item) => item.path,
    ),
  )

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  const toggleExpanded = (path) => {
    setExpanded((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path],
    )
  }

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-gray-200 bg-white">
      <div className="flex items-center gap-2 border-b border-gray-200 px-6 py-5">
        <Hexagon className="text-orange-500" size={22} strokeWidth={2.5} />
        <span className="text-lg font-bold text-gray-900">Stock Management</span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const hasChildren = Boolean(item.children)
          const active = hasChildren
            ? isChildActive(item, pathname)
            : pathname === item.path
          const isOpen = expanded.includes(item.path)

          if (!hasChildren) {
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            )
          }

          return (
            <div key={item.path}>
              <button
                type="button"
                onClick={() => toggleExpanded(item.path)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active ? 'bg-orange-500 text-white' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon size={18} />
                <span className="flex-1 text-left">{item.label}</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isOpen && (
                <div className="mt-1 space-y-1 pl-9">
                  {item.children.map((child) => {
                    const ChildIcon = child.icon
                    const childActive = pathname === child.path
                    return (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        className={`flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-medium ${
                          childActive ? 'text-orange-500' : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        <ChildIcon size={16} />
                        {child.label}
                      </NavLink>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="mx-3 mb-4 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  )
}

export default Sidebar
