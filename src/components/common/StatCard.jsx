import { TrendingUp } from 'lucide-react'

function StatCard({ label, value }) {
  return (
    <div className="flex-1 rounded-xl border border-gray-200 px-6 py-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wide text-blue-600">
          {label}
        </span>
        <TrendingUp size={18} className="text-emerald-500" />
      </div>
      <p className="mt-2 text-3xl font-bold text-blue-700">{value}</p>
    </div>
  )
}

export default StatCard
