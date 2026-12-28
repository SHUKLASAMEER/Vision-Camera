import { useMediaQuery } from '@mui/material'
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react'
import RecordCards from '@/shared/components/RecordCards'
import StateMessage from '@/shared/components/StateMessage'

const PHONE_QUERY = '(max-width: 767.95px)'
const ACTION_KEY = 'action'

function SortButton({ column, sortBy, sortDir, onSort, className = '' }) {
  const active = sortBy === column.key
  const Icon = active ? (sortDir === 'desc' ? ArrowDown : ArrowUp) : ArrowUpDown
  return (
    <button
      type="button"
      onClick={() => onSort(column.key)}
      className={`flex items-center gap-1 hover:text-gray-900 ${active ? 'text-brand-700' : ''} ${className}`}
    >
      {column.label}
      <Icon size={12} className={active ? 'text-orange-600' : 'text-gray-400'} />
    </button>
  )
}

function SortBar({ columns, ...sort }) {
  return (
    <div className="mb-3 flex items-center gap-2 overflow-x-auto text-xs font-medium text-gray-600">
      <span className="shrink-0">Sort by</span>
      {columns.map((column) => (
        <SortButton
          key={column.key}
          column={column}
          {...sort}
          className={`min-h-9 shrink-0 rounded-full border bg-white px-3 ${sort.sortBy === column.key ? 'border-brand-600' : 'border-gray-200'}`}
        />
      ))}
    </div>
  )
}

// A table on wide screens, cards on a phone. Each column says where it goes on
// the card: `card` is 'title', 'badge' or 'field'; others are left to
// the details popup.
function Table({ columns, data, sortBy, sortDir, onSort, onView }) {
  const isPhone = useMediaQuery(PHONE_QUERY, { noSsr: true })

  if (data.length === 0) {
    return <StateMessage title="No records found" hint="Try clearing a filter, or add a new record." />
  }

  if (isPhone && columns.some((column) => column.card === 'title')) {
    const sortable = onSort ? columns.filter((column) => column.sortable) : []
    return (
      <>
        {sortable.length > 0 && <SortBar columns={sortable} sortBy={sortBy} sortDir={sortDir} onSort={onSort} />}
        <RecordCards columns={columns} data={data} onView={onView} />
      </>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-panel">
      <table className="w-full min-w-max border-separate border-spacing-0 text-left">
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={`border-b border-brand-100 bg-brand-50 px-4 py-3 text-xs font-semibold whitespace-nowrap text-brand-800 ${column.key === ACTION_KEY ? 'sticky right-0' : ''}`}
              >
                {onSort && column.sortable ? (
                  <SortButton column={column} sortBy={sortBy} sortDir={sortDir} onSort={onSort} />
                ) : (
                  column.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={row.id ?? index} className="group">
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={`border-b border-gray-100 bg-white px-4 py-3 text-sm text-gray-700 transition-colors group-last:border-b-0 group-hover:bg-orange-50/60 ${
                    column.key === ACTION_KEY ? 'sticky right-0 w-14 px-2 group-hover:bg-orange-50' : 'truncate'
                  } ${column.card === 'title' ? 'max-w-[260px]' : 'max-w-[180px]'}`}
                >
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table
