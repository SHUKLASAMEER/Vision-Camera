import { Loader2, SearchX } from 'lucide-react'

function StateMessage({ loading = false, title, hint }) {
  const Icon = loading ? Loader2 : SearchX
  return (
    <div
      role="status"
      className="flex flex-col items-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center"
    >
      <Icon size={28} className={loading ? 'animate-spin text-orange-500' : 'text-gray-400'} />
      <p className="mt-3 text-sm font-semibold text-gray-700">{title}</p>
      {hint && <p className="mt-1 text-sm text-gray-500">{hint}</p>}
    </div>
  )
}

export default StateMessage
