import { X } from 'lucide-react'
import Modal from '@/shared/components/Modal'
import Button from '@/shared/components/Button'

function AssignDevicesModal({
  open,
  client,
  rows,
  submitting,
  onChangeRow,
  onAddRow,
  onRemoveRow,
  onSubmit,
  onClose,
}) {
  return (
    <Modal open={open} title={`Assign Devices — ${client?.clientName ?? ''}`} onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="space-y-3">
          {rows.map((row, index) => (
            <div key={index} className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Device name"
                value={row.deviceName}
                onChange={(e) => onChangeRow(index, 'deviceName', e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
              />
              <input
                type="number"
                min="1"
                placeholder="Qty"
                value={row.qty}
                onChange={(e) => onChangeRow(index, 'qty', e.target.value)}
                className="w-24 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onRemoveRow(index)}
                className="text-gray-400 hover:text-red-500"
                aria-label="Remove device"
              >
                <X size={16} />
              </button>
            </div>
          ))}
          <button type="button" onClick={onAddRow} className="text-sm font-medium text-orange-500">
            + Add another device
          </button>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" loading={submitting}>
            Save Devices
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default AssignDevicesModal
