import { Printer } from 'lucide-react'
import Modal from '@/shared/components/Modal'
import Field from '@/shared/components/Field'
import Button from '@/shared/components/Button'
import { MAX_LABELS } from '@/modules/inventory/models/qrLabel.model'

const FIELDS = [
  { key: 'partName', label: 'Part Name' },
  { key: 'partCode', label: 'Part Code' },
  { key: 'supplierName', label: 'Supplier' },
  { key: 'warrantyEnd', label: 'Warranty End', placeholder: 'MM/YYYY' },
  { key: 'qty', label: 'Units per Label', type: 'number', min: 1 },
  { key: 'count', label: 'Number of Labels', type: 'number', min: 1, max: MAX_LABELS },
]

function LabelForm({ values, errors, submitting, onChange, onSubmit, onClose }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <p className="text-sm text-gray-500">
        Stock is added when a label is scanned, not when it is created. Each label works once.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map(({ key, ...field }) => (
          <Field
            key={key}
            {...field}
            value={values[key]}
            onChange={(event) => onChange(key, event.target.value)}
            error={errors[key]}
          />
        ))}
      </div>
      <div className="flex justify-end gap-3 max-sm:*:flex-1">
        <Button variant="outline" onClick={onClose} disabled={submitting}>
          Cancel
        </Button>
        <Button type="submit" loading={submitting}>
          Create Labels
        </Button>
      </div>
    </form>
  )
}

function LabelPreview({ labels, onPrint, onBack }) {
  return (
    <div className="space-y-4">
      <div className="grid max-h-96 grid-cols-2 gap-3 overflow-y-auto">
        {labels.map((label) => (
          <div key={label.serial} className="rounded-lg border border-gray-200 p-3 text-center">
            <img src={label.image} alt={`QR label ${label.serial}`} className="mx-auto w-36" />
            <p className="text-sm font-bold break-words text-gray-900">{label.partName}</p>
            <p className="text-xs break-words text-gray-500">
              {label.partCode} · Qty {label.qty}
            </p>
            <p className="text-xs text-gray-500">{label.serial}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-end gap-3 max-sm:*:flex-1">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onPrint}>
          <Printer size={16} />
          Print
        </Button>
      </div>
    </div>
  )
}

function QrLabelModal({ open, labels, onPrint, onBack, onClose, ...form }) {
  return (
    <Modal open={open} title="Create QR Labels" onClose={onClose}>
      {labels.length > 0 ? (
        <LabelPreview labels={labels} onPrint={onPrint} onBack={onBack} />
      ) : (
        <LabelForm {...form} onClose={onClose} />
      )}
    </Modal>
  )
}

export default QrLabelModal
