import { toExtraColumns } from '@/shared/utils/extraFields'
import DropdownMenu from '@/shared/components/DropdownMenu'

export function getSoldColumns({
  extraFieldNames,
  onView,
  onEdit,
  onViewClient,
  onPrint,
  onRestore,
  onDelete,
}) {
  return [
    { key: 'terminalId', label: 'Terminal ID' },
    { key: 'productName', label: 'Product Name', sortable: true },
    { key: 'supplierName', label: 'Supplier Name' },
    { key: 'qty', label: 'QTY', sortable: true },
    { key: 'warrantEnd', label: 'Warrant End' },
    { key: 'clientName', label: 'Client Name', sortable: true },
    { key: 'sellerName', label: 'Seller Name' },
    {
      key: 'partCode',
      label: 'Part Code (automatic)',
      render: (row) => <span className="text-gray-400">{row.partCode}</span>,
    },
    { key: 'location', label: 'Location' },
    { key: 'software', label: 'Software Version' },
    { key: 'firmwareVersion', label: 'Firmware Version' },
    {
      key: 'condition',
      label: 'Device Condition',
      render: (row) => (
        <span className={row.condition === 'Good' ? 'text-emerald-600' : 'text-red-500'}>
          {row.condition}
        </span>
      ),
    },
    { key: 'saleDate', label: 'Sale Date' },
    ...toExtraColumns(extraFieldNames),
    {
      key: 'action',
      label: '',
      render: (row) => (
        <DropdownMenu
          items={[
            { label: 'View Details', onClick: () => onView(row) },
            { label: 'Edit', onClick: () => onEdit(row) },
            { label: 'View Client', onClick: () => onViewClient(row) },
            { label: 'Print Details', onClick: () => onPrint(row) },
            { label: 'Restore to Stock', onClick: () => onRestore(row) },
            { label: 'Delete', onClick: () => onDelete(row), danger: true },
          ]}
        />
      ),
    },
  ]
}
