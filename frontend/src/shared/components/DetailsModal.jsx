import Modal from '@/shared/components/Modal'

function DetailsModal({ open, title, fields, onClose }) {
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <dl className="divide-y divide-gray-100 text-sm">
        {(fields ?? []).map((field, index) => (
          <div key={`${index}-${field.label}`} className="flex gap-3 py-2.5">
            <dt className="w-32 shrink-0 text-gray-500 sm:w-40">{field.label}</dt>
            <dd className="min-w-0 font-medium break-words text-gray-900">{field.value || '—'}</dd>
          </div>
        ))}
      </dl>
    </Modal>
  )
}

export default DetailsModal
