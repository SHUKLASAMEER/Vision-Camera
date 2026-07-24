import Modal from '@/shared/components/Modal'
import Table from '@/shared/components/Table'

const COLUMNS = [
  { key: 'terminalId', label: 'Terminal ID' },
  { key: 'partCode', label: 'Part Code' },
  { key: 'supplierName', label: 'Supplier' },
  { key: 'purchaseDate', label: 'Purchase Date' },
  { key: 'warrantEnd', label: 'Warranty End' },
  { key: 'condition', label: 'Status' },
  { key: 'saleDate', label: 'Installation Date' },
  { key: 'remarks', label: 'Notes' },
]

function DeviceDetailsModal({ open, title, items, loading, onClose }) {
  return (
    <Modal open={open} title={title} onClose={onClose} maxWidthClassName="max-w-4xl">
      {loading ? (
        <div className="py-10 text-center text-sm text-gray-400">Loading device details…</div>
      ) : items.length === 0 ? (
        <div className="py-10 text-center text-sm text-gray-400">No devices found.</div>
      ) : (
        <Table columns={COLUMNS} data={items} />
      )}
    </Modal>
  )
}

export default DeviceDetailsModal
