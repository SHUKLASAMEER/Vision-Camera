import StatCard from '@/components/common/StatCard'
import ActivityItem from '@/pages/Dashboard/components/ActivityItem'

const RECENT_ACTIVITIES = [
  { name: 'Rahul Patel', action: 'Sold the product', time: '2 mins ago' },
  { name: 'Sonia Varma', action: 'Recent Installations', time: '15 mins ago' },
  { name: 'Amit Kumar', action: 'Purchases', time: '45 mins ago' },
  { name: 'Priya Shah', action: 'Recent Sold the Hardwares', time: '1 hour ago' },
  { name: 'Vikram Singh', action: 'checked out for the day Purchases', time: '2 hours ago' },
  { name: 'Rahul Patel', action: 'Sold the product', time: '2 mins ago' },
  { name: 'Sonia Varma', action: 'Recent Installations', time: '15 mins ago' },
  { name: 'Amit Kumar', action: 'Purchases', time: '45 mins ago' },
  { name: 'Priya Shah', action: 'Recent Sold the Hardwares', time: '1 hour ago' },
  { name: 'Vikram Singh', action: 'checked out for the day Purchases', time: '2 hours ago' },
]

function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Good Morning, Anjali!</h1>
      <p className="mt-1 text-sm text-gray-500">Wed, July 14, 2026</p>

      <div className="mt-6 flex gap-6">
        <StatCard label="AVAILABLE STOCK" value="23" />
        <StatCard label="SOLD" value="1,024" />
      </div>

      <div className="mt-6 rounded-xl border border-gray-200 px-6 py-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900">Recent Activities</h2>
          <button type="button" className="text-sm font-medium text-orange-500">
            View All
          </button>
        </div>
        <div className="mt-2">
          {RECENT_ACTIVITIES.map((activity, index) => (
            <ActivityItem key={index} {...activity} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
