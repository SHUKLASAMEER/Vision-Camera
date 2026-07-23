import DropdownMenu from '@/shared/components/DropdownMenu'

export function getInStockColumns({ onView, onEdit, onDelete, onSell }) {
  return [
    { key: 'terminalId', label: 'Terminal ID' },
    { key: 'partName', label: 'Part Name', sortable: true },
    { key: 'partCode', label: 'Part Code' },
    { key: 'supplierName', label: 'Supplier Name', sortable: true },
    { key: 'qty', label: 'QTY', sortable: true },
    { key: 'purchaseDate', label: 'Purchase Date' },
    { key: 'warrantyEnd', label: 'Warranty End' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <span
          className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium ${
            row.status === 'Low Stock'
              ? 'bg-amber-50 text-amber-600'
              : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: 'action',
      label: '',
      render: (row) => (
        <DropdownMenu
          items={[
            { label: 'View Details', onClick: () => onView(row) },
            { label: 'Edit', onClick: () => onEdit(row) },
            { label: 'Mark Sold', onClick: () => onSell(row) },
            { label: 'Delete', onClick: () => onDelete(row), danger: true },
          ]}
        />
      ),
    },
  ]
}
