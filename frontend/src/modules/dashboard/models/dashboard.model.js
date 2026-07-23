import { formatRelativeTime } from '@/shared/utils/dateTime'

// Shapes the raw API response into what the views need — no data lives here,
// only the transform (this used to be dashboard.mock.js's job).
export function toStatViewModel(stat) {
  return {
    key: stat.key,
    label: stat.label,
    value: typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value,
  }
}

export function toActivityViewModel(activity) {
  return {
    id: activity.id,
    name: activity.actorName,
    action: activity.message,
    time: formatRelativeTime(activity.createdAt),
  }
}
