import { useEffect } from 'react'
import { X } from 'lucide-react'
import Card from '@/shared/components/Card'

function Modal({ open, title, onClose, children, maxWidthClassName = 'max-w-lg' }) {
  useEffect(() => {
    if (!open) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  // Above the MUI sidebar (1200), below dropdowns opened inside it (1300).
  return (
    <div
      className="fixed inset-0 z-[1250] flex items-center justify-center bg-black/40 px-4 py-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <Card
        className={`w-full ${maxWidthClassName} max-h-full overflow-y-auto bg-white px-6 py-5`}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </Card>
    </div>
  )
}

export default Modal
