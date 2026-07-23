import StatCard from '@/shared/components/StatCard'
import ActivityItem from '@/modules/dashboard/views/components/ActivityItem'
import { useDashboardPresenter } from '@/modules/dashboard/presenters/useDashboardPresenter'

function DashboardView() {
  const { greeting, stats, activities, loading, error, showingAll, toggleViewAll } =
    useDashboardPresenter()

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Good Morning, {greeting.name}!</h1>
      <p className="mt-1 text-sm text-gray-500">{greeting.date}</p>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
      )}

      <div className="mt-6 flex gap-6">
        {loading
          ? Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-24 flex-1 animate-pulse rounded-xl border border-gray-200 bg-gray-50"
              />
            ))
          : stats.map((stat) => (
              <StatCard key={stat.key ?? stat.label} label={stat.label} value={stat.value} />
            ))}
      </div>

      <div className="mt-6 rounded-xl border border-gray-200 px-6 py-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900">Recent Activities</h2>
          <button
            type="button"
            onClick={toggleViewAll}
            className="text-sm font-medium text-orange-500"
          >
            {showingAll ? 'Show Less' : 'View All'}
          </button>
        </div>
        <div className="mt-2">
          {loading ? (
            <p className="py-6 text-center text-sm text-gray-400">Loading activities…</p>
          ) : activities.length === 0 ? (
            <p className="py-6 text-center text-sm text-gray-400">No recent activity yet.</p>
          ) : (
            activities.map((activity) => <ActivityItem key={activity.id} {...activity} />)
          )}
        </div>
      </div>
    </div>
  )
}

export default DashboardView
