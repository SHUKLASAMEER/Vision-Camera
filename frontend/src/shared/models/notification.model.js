import { formatRelativeTime } from '@/shared/utils/dateTime'

export function toNotificationViewModel(notification) {
  return {
    id: notification.id,
    type: notification.type,
    title: notification.title,
    message: notification.message,
    read: notification.read,
    time: formatRelativeTime(notification.createdAt),
  }
}
