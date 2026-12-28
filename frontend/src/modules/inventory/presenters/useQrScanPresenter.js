import { useCallback, useEffect, useRef, useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'

const RETRY_DELAY_MS = 3000
const CONFLICT_STATUS = 409
const SCAN_SIZE_PX = 800

// The library only reads the middle of the picture by default, which misses a
// QR held close to the camera. Read the largest centred square instead.
function getScanRegion(video) {
  const size = Math.min(video.videoWidth, video.videoHeight)
  const scaledSize = Math.min(size, SCAN_SIZE_PX)
  return {
    x: Math.round((video.videoWidth - size) / 2),
    y: Math.round((video.videoHeight - size) / 2),
    width: size,
    height: size,
    downScaledWidth: scaledSize,
    downScaledHeight: scaledSize,
  }
}

function getCameraErrorMessage(error) {
  if (!window.isSecureContext) return 'The camera only works on an https:// page or on localhost.'
  if (/not found/i.test(String(error))) {
    return 'The camera could not be opened. Allow camera access in the browser, or upload a photo of the QR.'
  }
  return 'The camera could not be started. You can upload a photo of the QR instead.'
}

export function useQrScanPresenter({ onAdded, onNeedsDetails }) {
  const [open, setOpen] = useState(false)
  const [result, setResult] = useState(null)
  const [cameraError, setCameraError] = useState('')
  const videoRef = useRef(null)
  const busyRef = useRef(false)
  const lastCodeRef = useRef('')
  const handleCodeRef = useRef(null)

  const close = useCallback(() => setOpen(false), [])

  const openScanner = () => {
    setResult(null)
    setCameraError('')
    lastCodeRef.current = ''
    setOpen(true)
  }

  const handleCode = async (code) => {
    // The camera reports the same QR many times a second while it is in view.
    if (!code.trim() || busyRef.current || code === lastCodeRef.current) return
    busyRef.current = true
    lastCodeRef.current = code

    try {
      const { data } = await apiClient.post('/inventory/in-stock/scan', { code })
      if (data.status === 'added') {
        setResult({
          type: 'success',
          message: `${data.item.partName}: ${data.addedQty} added, ${data.item.qty} now in stock.`,
        })
        onAdded()
      } else {
        setOpen(false)
        onNeedsDetails(data)
      }
    } catch (err) {
      const isDuplicate = err.statusCode === CONFLICT_STATUS
      setResult({ type: isDuplicate ? 'warning' : 'error', message: err.message || 'Scan failed.' })
      if (!isDuplicate) {
        setTimeout(() => {
          lastCodeRef.current = ''
        }, RETRY_DELAY_MS)
      }
    } finally {
      busyRef.current = false
    }
  }

  // Lets the long-lived camera callback always reach the latest handler.
  useEffect(() => {
    handleCodeRef.current = handleCode
  })

  useEffect(() => {
    if (!open) return undefined
    let scanner = null
    let cancelled = false

    async function startCamera() {
      try {
        const { default: QrScanner } = await import('qr-scanner')
        if (cancelled) return
        scanner = new QrScanner(videoRef.current, ({ data }) => handleCodeRef.current(data), {
          preferredCamera: 'environment',
          calculateScanRegion: getScanRegion,
          returnDetailedScanResult: true,
        })
        await scanner.start()
      } catch (err) {
        if (!cancelled) setCameraError(getCameraErrorMessage(err))
      }
    }
    startCamera()

    return () => {
      cancelled = true
      scanner?.destroy()
    }
  }, [open])

  const handlePhoto = async (event) => {
    const [file] = event.target.files
    event.target.value = ''
    if (!file) return
    try {
      const { default: QrScanner } = await import('qr-scanner')
      const { data } = await QrScanner.scanImage(file, { returnDetailedScanResult: true })
      lastCodeRef.current = ''
      await handleCode(data)
    } catch {
      setResult({ type: 'error', message: 'No QR code was found in this photo.' })
    }
  }

  return {
    openScanner,
    modalProps: { open, videoRef, result, cameraError, onPhoto: handlePhoto, onClose: close },
  }
}
