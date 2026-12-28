import { toExtraColumns } from '@/shared/utils/extraFields'
import StatusBadge from '@/shared/components/StatusBadge'
import { isLowStock } from '@/shared/models/stockLevel.model'
import PartName from '@/modules/inventory/views/components/PartName'
import QtyBadge from '@/modules/inventory/views/components/QtyBadge'
import DropdownMenu from '@/shared/components/DropdownMenu'

// Shown only once some product has a value, to keep the table narrow.
const OPTIONAL_COLUMNS = [
  { key: 'location', label: 'Location', card: 'field' },
  { key: 'notes', label: 'Notes' },
]

export function getInStockColumns({ rows, extraFieldNames, onView, onEdit, onDelete, onSell, onCreateLabel }) {
  return [
    { key: 'terminalId', label: 'Terminal ID', card: 'field' },
    {
      key: 'partName',
      label: 'Part Name',
      sortable: true,
      card: 'title',
      render: (row) => <PartName name={row.partName} />,
    },
    { key: 'partCode', label: 'Part Code', card: 'field' },
    { key: 'supplierName', label: 'Supplier Name', sortable: true, card: 'field' },
    {
      key: 'qty',
      label: 'QTY',
      sortable: true,
      card: 'badge',
      render: (row) => <QtyBadge qty={row.qty} unit={isLowStock(row) ? 'left' : 'units'} isLow={isLowStock(row)} />,
    },
    { key: 'purchaseDate', label: 'Purchase Date' },
    { key: 'warrantyEnd', label: 'Warranty End', card: 'field' },
    ...OPTIONAL_COLUMNS.filter(({ key }) => rows.some((row) => row[key])),
    ...toExtraColumns(extraFieldNames),
    {
      key: 'status',
      label: 'Status',
      card: 'badge',
      render: (row) => (
        <StatusBadge tone={row.status === 'Low Stock' ? 'warning' : 'good'}>{row.status}</StatusBadge>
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
