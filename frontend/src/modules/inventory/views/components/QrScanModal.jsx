import { ImageUp } from 'lucide-react'
import Modal from '@/shared/components/Modal'
import Button from '@/shared/components/Button'

const RESULT_CLASSES = {
  success: 'bg-emerald-50 text-emerald-700',
  warning: 'bg-amber-50 text-amber-700',
  error: 'bg-red-50 text-red-700',
}

function QrScanModal({ open, videoRef, result, cameraError, onPhoto, onClose }) {
  return (
    <Modal open={open} title="Scan QR to Add Stock" onClose={onClose}>
      <p className="mb-3 text-sm text-gray-500">
        Hold the product&apos;s QR code in front of the camera. You can scan several one after another.
      </p>

      {cameraError ? (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{cameraError}</p>
      ) : (
        <div className="relative overflow-hidden rounded-lg bg-gray-900">
          <video ref={videoRef} className="h-[45vh] max-h-80 w-full object-cover" muted playsInline />
        </div>
      )}

      <div role="status" aria-live="polite">
        {result && (
          <p className={`mt-3 rounded-lg px-4 py-3 text-sm font-medium ${RESULT_CLASSES[result.type]}`}>
            {result.message}
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-orange-600 focus-within:underline hover:text-orange-700">
          <ImageUp size={16} />
          Upload QR photo
          <input type="file" accept="image/*" className="sr-only" onChange={onPhoto} />
        </label>
        <Button variant="outline" onClick={onClose}>
          Done
        </Button>
      </div>
    </Modal>
  )
}

export default QrScanModal
