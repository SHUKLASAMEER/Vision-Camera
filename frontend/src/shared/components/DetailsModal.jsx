import Modal from '@/shared/components/Modal'

function DetailsModal({ open, title, fields, onClose }) {
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <dl className="space-y-2 text-sm">
        {(fields ?? []).map((field, index) => (
          <div key={`${index}-${field.label}`} className="flex gap-2">
            <dt className="w-40 shrink-0 text-gray-500">{field.label}</dt>
            <dd className="font-medium text-gray-900">{field.value || '—'}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  )
}

export default DetailsModal
