import { ChevronDown } from 'lucide-react'
import Modal from '@/shared/components/Modal'
import Field from '@/shared/components/Field'
import Card from '@/shared/components/Card'

function DeviceFields(item) {
  return [
    { label: 'Terminal ID', value: item.terminalId },
    { label: 'Part Code', value: item.partCode },
    { label: 'Serial Number', value: item.serialNumber },
    { label: 'Supplier', value: item.supplierName },
    { label: 'Purchase Date', value: item.purchaseDate },
    { label: 'Warranty End', value: item.warrantEnd },
    { label: 'Software Version', value: item.software },
    { label: 'Firmware Version', value: item.firmwareVersion },
    { label: 'Device Condition', value: item.condition },
    { label: 'Installation Date', value: item.saleDate },
    { label: 'Status', value: 'Installed' },
    { label: 'Notes', value: item.remarks },
  ]
}

function AllDevicesModal({
  open,
  clientName,
  items,
  hasAnyDevices,
  loading,
  search,
  partNameOptions,
  partNameFilter,
  statusOptions,
  statusFilter,
  expandedId,
  onSearchChange,
  onPartNameFilterChange,
  onStatusFilterChange,
  onToggleExpand,
  onClose,
}) {
  return (
    <Modal
      open={open}
      title={`Assigned Devices — ${clientName}`}
      onClose={onClose}
      maxWidthClassName="max-w-3xl"
    >
      {!loading && hasAnyDevices && (
        <div className="mb-4 grid grid-cols-3 gap-3">
          <Field
            label="Search"
            placeholder="Terminal ID, Part Name, Part Code"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <Field
            label="Part Name"
            type="select"
            placeholder="All Part Names"
            options={partNameOptions}
            value={partNameFilter}
            onChange={(e) => onPartNameFilterChange(e.target.value)}
          />
          <Field
            label="Status"
            type="select"
            placeholder="All Status"
            options={statusOptions}
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
          />
        </div>
      )}

      {loading ? (
        <div className="py-10 text-center text-sm text-gray-400">Loading assigned devices…</div>
      ) : !hasAnyDevices ? (
        <div className="py-10 text-center text-sm font-medium text-gray-500">
          No Devices Assigned
        </div>
      ) : items.length === 0 ? (
        <div className="py-10 text-center text-sm text-gray-400">No matching devices found.</div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const expanded = expandedId === item.id
            return (
              <Card key={item.id} className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => onToggleExpand(item.id)}
                  className="flex w-full items-center justify-between gap-3 text-left"
                >
                  <div>
                    <p className="text-sm font-bold text-gray-900">{item.productName}</p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      Terminal ID: {item.terminalId} · Part Code: {item.partCode}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium ${
                        item.condition === 'Not Good'
                          ? 'bg-red-50 text-red-600'
                          : 'bg-emerald-50 text-emerald-600'
                      }`}
                    >
                      {item.condition}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`text-gray-400 transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {expanded && (
                  <dl className="mt-3 space-y-1.5 border-t border-gray-100 pt-3 text-sm">
                    {DeviceFields(item).map((field) => (
                      <div key={field.label} className="flex gap-2">
                        <dt className="w-40 shrink-0 text-gray-500">{field.label}</dt>
                        <dd className="font-medium text-gray-900">{field.value || '—'}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </Card>
            )
          })}
        </div>
      )}
    </Modal>
  )
}

export default AllDevicesModal
