import { useId, useState } from 'react'
import { ChevronDown, SlidersHorizontal } from 'lucide-react'

// On a phone the filters stay folded so the records come first.
function FilterPanel({ values, className = '', children }) {
  const [open, setOpen] = useState(false)
  const contentId = useId()
  const activeCount = values.filter(Boolean).length

  return (
    <section aria-label="Filters" className="mt-4 rounded-xl border border-gray-200 bg-white shadow-panel sm:mt-5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-12 w-full items-center gap-2 px-4 text-sm font-semibold text-gray-800 sm:hidden"
      >
        <SlidersHorizontal size={16} className="text-brand-600" />
        Filters
        {activeCount > 0 && (
          <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs text-orange-800">{activeCount} on</span>
        )}
        <ChevronDown size={16} className={`ml-auto text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div
        id={contentId}
        className={`gap-4 px-4 pb-4 sm:grid sm:grid-cols-2 sm:p-5 ${open ? 'grid' : 'hidden'} ${className}`}
      >
        {children}
      </div>
    </section>
  )
}

export default FilterPanel
