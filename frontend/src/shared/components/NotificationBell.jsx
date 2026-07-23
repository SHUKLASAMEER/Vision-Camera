import { useEffect, useRef, useState } from 'react'
import { Bell } from 'lucide-react'
import { useNotificationsPresenter } from '@/shared/presenters/useNotificationsPresenter'

function NotificationBell() {
  const { notifications, unreadCount, loading, markAsRead, markAllAsRead, clearAll } =
    useNotificationsPresenter()
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="relative text-gray-500 hover:text-gray-700"
        aria-label="Notifications"
      >
        <Bell size={22} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-red-500" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-40 mt-2 w-80 rounded-xl border border-gray-200 bg-white shadow-lg">
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
            <h3 className="text-sm font-bold text-gray-900">Notifications</h3>
            {notifications.length > 0 && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="text-xs font-medium text-orange-500 hover:text-orange-600"
                >
                  Mark all as read
                </button>
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs font-medium text-gray-400 hover:text-red-500"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto">
            {loading ? (
              <p className="px-4 py-6 text-center text-sm text-gray-400">Loading…</p>
            ) : notifications.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <p className="text-2xl">🔔</p>
                <p className="mt-2 text-sm font-semibold text-gray-700">No Notifications</p>
                <p className="mt-1 text-xs text-gray-400">There are no notifications yet.</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <button
                  key={notification.id}
                  type="button"
                  onClick={() => !notification.read && markAsRead(notification.id)}
                  className={`flex w-full items-start gap-2 border-b border-gray-50 px-4 py-3 text-left last:border-0 hover:bg-gray-50 ${
                    notification.read ? '' : 'bg-orange-50/40'
                  }`}
                >
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      notification.read ? 'bg-transparent' : 'bg-orange-500'
                    }`}
                  />
                  <span className="flex-1">
                    <span className="block text-sm font-semibold text-gray-900">
                      {notification.title}
                    </span>
                    <span className="block text-xs text-gray-600">{notification.message}</span>
                    <span className="mt-0.5 block text-xs text-gray-400">
                      {notification.time}
                    </span>
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default NotificationBell
