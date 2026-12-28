import { ChevronRight } from 'lucide-react'

const isFilled = (value) => value !== undefined && value !== null && value !== ''

function RecordCard({ row, columns, onView }) {
  const inSlot = (slot) => columns.filter((column) => column.card === slot)
  const show = (column) => (column.render ? column.render(row) : row[column.key])
  const action = columns.find((column) => column.key === 'action')
  const fields = inSlot('field').filter((column) => isFilled(row[column.key]))

  return (
    <li className="rounded-xl border border-gray-200 bg-white p-4 shadow-panel">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1 text-base font-semibold text-gray-900">
          {inSlot('title').map((column) => (
            <div key={column.key}>{show(column)}</div>
          ))}
        </div>
        {action && <div className="-mt-1.5 -mr-2 shrink-0">{action.render(row)}</div>}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {inSlot('badge').map((column) => (
          <span key={column.key}>{show(column)}</span>
        ))}
        {onView && (
          <button
            type="button"
            onClick={() => onView(row)}
            className="-my-2 -mr-2 ml-auto inline-flex min-h-11 items-center gap-0.5 rounded-lg px-2 text-sm font-semibold text-brand-700"
          >
            Details
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        )}
      </div>
      {fields.length > 0 && (
        <dl className="mt-3 grid grid-flow-row-dense grid-cols-2 gap-x-4 gap-y-3 border-t border-gray-100 pt-3">
          {fields.map((column) => (
            <div key={column.key} className={`min-w-0 ${column.isWide ? 'col-span-2' : ''}`}>
              <dt className="text-xs text-gray-500">{column.label}</dt>
              <dd className="text-sm font-medium break-words text-gray-800">{show(column)}</dd>
            </div>
          ))}
        </dl>
      )}
    </li>
  )
}

function RecordCards({ columns, data, onView }) {
  return (
    <ul className="space-y-3">
      {data.map((row, index) => (
        <RecordCard key={row.id ?? index} row={row} columns={columns} onView={onView} />
      ))}
    </ul>
  )
}

export default RecordCards
