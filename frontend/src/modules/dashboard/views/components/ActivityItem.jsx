import Avatar from '@/shared/components/Avatar'

function ActivityItem({ name, action, time }) {
  return (
    <div className="flex items-center gap-3 border-b border-gray-100 py-3.5 last:border-0">
      <Avatar size={36} />
      <div>
        <p className="text-sm text-gray-800">
          <span className="font-semibold">{name}</span> {action}
        </p>
        <p className="text-xs text-gray-400">{time}</p>
      </div>
    </div>
  )
}

export default ActivityItem
