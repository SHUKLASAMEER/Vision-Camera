import { Bell } from 'lucide-react'
import SearchBar from '@/shared/components/SearchBar'
import Avatar from '@/shared/components/Avatar'
import { useAuth } from '@/shared/hooks/useAuth'

function Navbar() {
  const { user } = useAuth()

  return (
    <header className="flex items-center gap-6 border-b border-gray-200 bg-white px-6 py-4">
      <SearchBar
        placeholder="Search employees, sites, or reports..."
        className="max-w-md flex-1"
      />

      <div className="ml-auto flex items-center gap-5">
        <button
          type="button"
          className="relative text-gray-500 hover:text-gray-700"
          aria-label="Notifications"
        >
          <Bell size={22} />
          <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
            <p className="text-xs text-gray-500">{user?.role}</p>
          </div>
          <Avatar size={40} />
        </div>
      </div>
    </header>
  )
}

export default Navbar
