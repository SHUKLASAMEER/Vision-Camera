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
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Device name"
                value={row.deviceName}
                onChange={(e) => onChangeRow(index, 'deviceName', e.target.value)}
                className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2.5 text-base text-gray-800 placeholder:text-gray-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 focus:outline-none sm:text-sm"
              />
              <input
                type="number"
                min="1"
                placeholder="Qty"
                value={row.qty}
                onChange={(e) => onChangeRow(index, 'qty', e.target.value)}
                className="w-20 rounded-lg border border-gray-300 px-3 py-2.5 text-base text-gray-800 placeholder:text-gray-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={() => onRemoveRow(index)}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600"
                aria-label="Remove device"
              >
                <X size={16} />
              </button>
            </div>
          ))}
          <button type="button" onClick={onAddRow} className="min-h-11 text-sm font-semibold text-orange-700">
            + Add another device
          </button>
        </div>

        <div className="flex justify-end gap-3 max-sm:*:flex-1">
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
