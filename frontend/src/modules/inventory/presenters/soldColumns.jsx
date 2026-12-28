import { toExtraColumns } from '@/shared/utils/extraFields'
import StatusBadge from '@/shared/components/StatusBadge'
import PartName from '@/modules/inventory/views/components/PartName'
import QtyBadge from '@/modules/inventory/views/components/QtyBadge'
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
    {
      key: 'productName',
      label: 'Product Name',
      sortable: true,
      card: 'title',
      render: (row) => <PartName name={row.productName} />,
    },
    { key: 'supplierName', label: 'Supplier Name' },
    {
      key: 'qty',
      label: 'QTY',
      sortable: true,
      card: 'badge',
      render: (row) => <QtyBadge qty={row.qty} unit="sold" />,
    },
    { key: 'warrantEnd', label: 'Warrant End', card: 'field' },
    { key: 'clientName', label: 'Client Name', sortable: true, card: 'field' },
    { key: 'sellerName', label: 'Seller Name', card: 'field' },
    {
      key: 'partCode',
      label: 'Part Code (automatic)',
      render: (row) => <span className="text-gray-500">{row.partCode}</span>,
    },
    { key: 'location', label: 'Location', card: 'field', isWide: true },
    { key: 'software', label: 'Software Version' },
    { key: 'firmwareVersion', label: 'Firmware Version' },
    {
      key: 'condition',
      label: 'Device Condition',
      card: 'badge',
      render: (row) =>
        row.condition && (
          <StatusBadge tone={row.condition === 'Good' ? 'good' : 'bad'}>{row.condition}</StatusBadge>
        ),
    },
    { key: 'saleDate', label: 'Sale Date', card: 'field' },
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
