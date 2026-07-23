import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react'

function Table({ columns, data, sortBy, sortDir, onSort }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full min-w-max border-collapse text-left">
        <thead>
          <tr className="bg-gray-100">
            {columns.map((column) => {
              const sortable = Boolean(onSort && column.sortable)
              const active = sortable && sortBy === column.key
              const Icon = active ? (sortDir === 'desc' ? ArrowDown : ArrowUp) : ArrowUpDown

              return (
                <th
                  key={column.key}
                  className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-gray-600"
                >
                  {sortable ? (
                    <button
                      type="button"
                      onClick={() => onSort(column.key)}
                      className="flex items-center gap-1 hover:text-gray-900"
                    >
                      {column.label}
                      <Icon size={12} className={active ? 'text-gray-700' : 'text-gray-400'} />
                    </button>
                  ) : (
                    column.label
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-10 text-center text-sm text-gray-400"
              >
                No records found.
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr key={row.id ?? index} className="border-t border-gray-100">
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="max-w-[160px] truncate px-4 py-3 text-sm text-gray-700"
                  >
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Table
