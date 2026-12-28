import DropdownMenu from '@/shared/components/DropdownMenu'

// Shown only once some product has a value, to keep the table narrow.
const OPTIONAL_COLUMNS = [
  { key: 'location', label: 'Location' },
  { key: 'notes', label: 'Notes' },
]

export function getInStockColumns({ rows, extraFieldNames, onView, onEdit, onDelete, onSell, onCreateLabel }) {
  return [
    { key: 'terminalId', label: 'Terminal ID' },
    { key: 'partName', label: 'Part Name', sortable: true },
    { key: 'partCode', label: 'Part Code' },
    { key: 'supplierName', label: 'Supplier Name', sortable: true },
    { key: 'qty', label: 'QTY', sortable: true },
    { key: 'purchaseDate', label: 'Purchase Date' },
    { key: 'warrantyEnd', label: 'Warranty End' },
    ...OPTIONAL_COLUMNS.filter(({ key }) => rows.some((row) => row[key])),
    ...extraFieldNames.map((name) => ({
      key: `extra:${name}`,
      label: name,
      render: (row) => row.extraFields?.[name],
    })),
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
            { label: 'Create QR Labels', onClick: () => onCreateLabel(row) },
            { label: 'Delete', onClick: () => onDelete(row), danger: true },
          ]}
        />
      ),
    },
  ]
}
