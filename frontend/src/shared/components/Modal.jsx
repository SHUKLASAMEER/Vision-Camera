import { useEffect, useId } from 'react'
import { X } from 'lucide-react'

// A centred popup on wide screens, a sheet from the bottom edge on a phone.
function Modal({ open, title, onClose, children, maxWidthClassName = 'max-w-lg' }) {
  const titleId = useId()

  useEffect(() => {
    if (!open) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  if (!open) return null

  // Above the MUI sidebar (1200), below dropdowns opened inside it (1300).
  return (
    <div
      className="fixed inset-0 z-[1250] flex items-end justify-center bg-brand-900/50 sm:items-center sm:px-4 sm:py-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:max-h-full sm:rounded-2xl ${maxWidthClassName}`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-gray-200 py-2 pr-2 pl-4 sm:pl-6">
          <h2 id={titleId} className="min-w-0 text-base font-bold break-words text-gray-900">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal
