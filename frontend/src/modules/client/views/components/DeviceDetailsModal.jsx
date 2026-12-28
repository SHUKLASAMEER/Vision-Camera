import Modal from '@/shared/components/Modal'
import Table from '@/shared/components/Table'

const COLUMNS = [
  { key: 'terminalId', label: 'Terminal ID', card: 'title' },
  { key: 'partCode', label: 'Part Code', card: 'field' },
  { key: 'supplierName', label: 'Supplier', card: 'field' },
  { key: 'purchaseDate', label: 'Purchase Date', card: 'field' },
  { key: 'warrantEnd', label: 'Warranty End', card: 'field' },
  { key: 'condition', label: 'Status', card: 'field' },
  { key: 'saleDate', label: 'Installation Date', card: 'field' },
  { key: 'remarks', label: 'Notes', card: 'field' },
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
