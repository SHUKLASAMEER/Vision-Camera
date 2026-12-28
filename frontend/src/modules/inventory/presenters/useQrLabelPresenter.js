import { useState } from 'react'
import { useToast } from '@/shared/hooks/useToast'
import {
  createLabels,
  toLabelFormValues,
  validateLabelForm,
} from '@/modules/inventory/models/qrLabel.model'
import { printQrLabels } from '@/modules/inventory/presenters/printQrLabels'

const QR_IMAGE_OPTIONS = { errorCorrectionLevel: 'M', margin: 2, width: 480 }

export function useQrLabelPresenter() {
  const { showError } = useToast()
  const [open, setOpen] = useState(false)
  const [values, setValues] = useState(toLabelFormValues())
  const [errors, setErrors] = useState({})
  const [labels, setLabels] = useState([])
  const [submitting, setSubmitting] = useState(false)

  const openForm = (item) => {
    setValues(toLabelFormValues(item))
    setErrors({})
    setLabels([])
    setOpen(true)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateLabelForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      const { default: QRCode } = await import('qrcode')
      const withImages = await Promise.all(
        createLabels(values).map(async (label) => ({
          ...label,
          image: await QRCode.toDataURL(label.text, QR_IMAGE_OPTIONS),
        })),
      )
      setLabels(withImages)
    } catch (err) {
      showError(err.message || 'Failed to create QR labels.')
    } finally {
      setSubmitting(false)
    }
  }

  const handlePrint = async () => {
    try {
      await printQrLabels(labels)
    } catch (err) {
      showError(err.message || 'Failed to print QR labels.')
    }
  }

  return {
    openForm,
    modalProps: {
      open,
      values,
      errors,
      labels,
      submitting,
      onChange: (key, value) => setValues((prev) => ({ ...prev, [key]: value })),
      onSubmit: handleSubmit,
      onPrint: handlePrint,
      onBack: () => setLabels([]),
      onClose: () => setOpen(false),
    },
  }
}
