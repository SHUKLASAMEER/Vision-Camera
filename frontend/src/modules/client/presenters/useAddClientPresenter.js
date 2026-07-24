import { useEffect, useMemo, useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'
import { useToast } from '@/shared/hooks/useToast'
import { toSearchableOptions } from '@/shared/utils/searchableOptions'
import { toClientPayload, toAssignedDevicesPayload } from '@/modules/client/models/client.model'

const EMPTY_CLIENT = { assignTo: '', clientName: '', phone: '', location: '', companyName: '' }
const EMPTY_DEVICE_ROW = { deviceName: '', qty: '' }

function validateClientForm(values) {
  const errors = {}
  if (!values.assignTo) errors.assignTo = 'Assign to is required.'
  if (!values.clientName) errors.clientName = 'Client name is required.'
  if (!values.phone) errors.phone = 'Phone number is required.'
  if (!values.location) errors.location = 'Location is required.'
  if (!values.companyName) errors.companyName = 'Company name is required.'
  return errors
}

export function useAddClientPresenter() {
  const { showSuccess, showError } = useToast()

  const [values, setValues] = useState(EMPTY_CLIENT)
  const [errors, setErrors] = useState({})
  const [devices, setDevices] = useState([EMPTY_DEVICE_ROW])
  const [submitting, setSubmitting] = useState(false)
  const [employees, setEmployees] = useState([])

  useEffect(() => {
    apiClient
      .get('/employees')
      .then((response) => setEmployees(response.data))
      .catch(() => setEmployees([]))
  }, [])

  const employeeOptions = useMemo(() => toSearchableOptions(employees, 'fullName'), [employees])

  const setField = (key, value) => setValues((prev) => ({ ...prev, [key]: value }))

  const setDeviceField = (index, key, value) => {
    setDevices((prev) => prev.map((row, i) => (i === index ? { ...row, [key]: value } : row)))
  }

  const addDeviceRow = () => setDevices((prev) => [...prev, EMPTY_DEVICE_ROW])
  const removeDeviceRow = (index) => setDevices((prev) => prev.filter((_, i) => i !== index))

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateClientForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      const assignedDevices = toAssignedDevicesPayload(devices)
      const response = await apiClient.post('/clients', {
        ...toClientPayload(values),
        assignedDevices,
      })
      showSuccess(`Client ${response.data.clientName} added.`)
      setValues(EMPTY_CLIENT)
      setDevices([EMPTY_DEVICE_ROW])
      setErrors({})
    } catch (err) {
      showError(err.message || 'Failed to add client.')
    } finally {
      setSubmitting(false)
    }
  }

  return {
    values,
    errors,
    devices,
    submitting,
    employeeOptions,
    setField,
    setDeviceField,
    addDeviceRow,
    removeDeviceRow,
    handleSubmit,
  }
}
