import { useCallback, useEffect, useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'
import { useToast } from '@/shared/hooks/useToast'
import { toNotificationViewModel } from '@/shared/models/notification.model'

const POLL_INTERVAL_MS = 30000

export function useNotificationsPresenter() {
  const { showError } = useToast()
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const response = await apiClient.get('/notifications')
      setNotifications(response.data.notifications.map(toNotificationViewModel))
      setUnreadCount(response.data.unreadCount)
    } catch (err) {
      showError(err.message || 'Failed to load notifications.')
    } finally {
      setLoading(false)
    }
  }, [showError])

  // Poll so the unread badge stays current even without opening the
  // dropdown (e.g. after another user's action).
  useEffect(() => {
    load()
    const interval = setInterval(load, POLL_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [load])

  const markAsRead = async (id) => {
    try {
      await apiClient.put(`/notifications/${id}/read`)
      await load()
    } catch (err) {
      showError(err.message || 'Failed to mark notification as read.')
    }
  }

  const markAllAsRead = async () => {
    try {
      await apiClient.put('/notifications/read-all')
      await load()
    } catch (err) {
      showError(err.message || 'Failed to mark all notifications as read.')
    }
  }

  const clearAll = async () => {
    try {
      await apiClient.delete('/notifications')
      await load()
    } catch (err) {
      showError(err.message || 'Failed to clear notifications.')
    }
  }

  return {
    notifications,
    unreadCount,
    loading,
    refresh: load,
    markAsRead,
    markAllAsRead,
    clearAll,
  }
}
