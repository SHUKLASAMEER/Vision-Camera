import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { apiClient } from '@/shared/services/apiClient'
import { useToast } from '@/shared/hooks/useToast'
import { toSearchableOptions } from '@/shared/utils/searchableOptions'
import { useImportPresenter } from '@/shared/presenters/useImportPresenter'
import { CLIENT_IMPORT_SCHEMA } from '@/modules/client/models/clientImport.schema'
import { toClientPayload, toDeviceSelectionsPayload } from '@/modules/client/models/client.model'

const EMPTY_CLIENT = { assignTo: '', clientName: '', phone: '', location: '', companyName: '' }
const EMPTY_DEVICE_ROW = { inStockItemId: '', qty: '' }

function validateClientForm(values) {
  const errors = {}
  if (!values.assignTo) errors.assignTo = 'Assign to is required.'
  if (!values.clientName) errors.clientName = 'Client name is required.'
  if (!values.phone) errors.phone = 'Phone number is required.'
  if (!values.location) errors.location = 'Location is required.'
  if (!values.companyName) errors.companyName = 'Company name is required.'
  return errors
}

// Row-level device validation — each selected row must reference a still
// -available in-stock item and a quantity between 1 and what's on hand.
function validateDevices(devices, inStockById) {
  const rowErrors = {}
  let selectedCount = 0

  devices.forEach((row, index) => {
    if (!row.inStockItemId) return
    selectedCount += 1

    const item = inStockById.get(Number(row.inStockItemId))
    const qty = Number(row.qty)
    const rowError = {}

    if (!item) {
      rowError.inStockItemId = 'This device is no longer available in stock.'
    }
    if (!row.qty || Number.isNaN(qty) || qty <= 0) {
      rowError.qty = 'Enter a quantity of at least 1.'
    } else if (item && qty > item.qty) {
      rowError.qty = `Only ${item.qty} unit(s) available.`
    }

    if (Object.keys(rowError).length > 0) rowErrors[index] = rowError
  })

  return { rowErrors, selectedCount }
}

export function useAddClientPresenter() {
  const { showSuccess, showError } = useToast()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  // Show the imported clients: /client/add -> /client/view, also for Sub Admin.
  const fileImport = useImportPresenter({
    schema: CLIENT_IMPORT_SCHEMA,
    onImported: () => navigate(pathname.replace(/add$/, 'view')),
  })

  const [values, setValues] = useState(EMPTY_CLIENT)
  const [errors, setErrors] = useState({})
  const [devices, setDevices] = useState([EMPTY_DEVICE_ROW])
  const [deviceErrors, setDeviceErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [employees, setEmployees] = useState([])
  const [inStockItems, setInStockItems] = useState([])

  useEffect(() => {
    apiClient
      .get('/employees')
      .then((response) => setEmployees(response.data))
      .catch(() => setEmployees([]))
  }, [])

  const loadInStock = useCallback(async () => {
    try {
      const response = await apiClient.get('/inventory/in-stock', { status: 'In Stock' })
      setInStockItems(response.data)
    } catch {
      setInStockItems([])
    }
  }, [])

  useEffect(() => {
    loadInStock()
  }, [loadInStock])

  const employeeOptions = useMemo(() => toSearchableOptions(employees, 'fullName'), [employees])

  const inStockById = useMemo(
    () => new Map(inStockItems.map((item) => [item.id, item])),
    [inStockItems],
  )

  // Every device row must reference a distinct in-stock item — an item
  // already picked in another row is hidden from the rest of the dropdowns
  // (rather than merely flagged) so the same unit can never be double-added.
  const selectedIds = useMemo(
    () => new Set(devices.map((row) => Number(row.inStockItemId)).filter(Boolean)),
    [devices],
  )

  const getDeviceOptions = (rowIndex) => {
    const ownId = Number(devices[rowIndex]?.inStockItemId) || null
    return inStockItems
      .filter((item) => item.id === ownId || !selectedIds.has(item.id))
      .map((item) => ({
        value: item.id,
        label: item.partName,
        keywords: `${item.partName} ${item.partCode}`,
      }))
  }

  const setField = (key, value) => setValues((prev) => ({ ...prev, [key]: value }))

  const setDeviceField = (index, key, value) => {
    setDevices((prev) => prev.map((row, i) => (i === index ? { ...row, [key]: value } : row)))
    setDeviceErrors((prev) => {
      if (!prev[index]) return prev
      const next = { ...prev }
      delete next[index]
      return next
    })
  }

  const selectDevice = (index, itemId) => {
    const item = inStockById.get(Number(itemId))
    setDevices((prev) =>
      prev.map((row, i) =>
        i === index ? { inStockItemId: itemId, qty: row.qty || (item ? '1' : '') } : row,
      ),
    )
    setDeviceErrors((prev) => {
      if (!prev[index]) return prev
      const next = { ...prev }
      delete next[index]
      return next
    })
  }

  const addDeviceRow = () => setDevices((prev) => [...prev, EMPTY_DEVICE_ROW])
  const removeDeviceRow = (index) => {
    setDevices((prev) => prev.filter((_, i) => i !== index))
    setDeviceErrors((prev) => {
      const next = {}
      Object.entries(prev).forEach(([key, value]) => {
        const i = Number(key)
        if (i < index) next[i] = value
        else if (i > index) next[i - 1] = value
      })
      return next
    })
  }

  // Selecting a device, editing a quantity, or clicking "Add Another Device"
  // only ever touches local form state — the client (and its inventory
  // deduction) is created in one request, only when this handler runs.
  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateClientForm(values)
    const { rowErrors, selectedCount } = validateDevices(devices, inStockById)
    if (selectedCount === 0) nextErrors.devices = 'Select at least one device.'

    setErrors(nextErrors)
    setDeviceErrors(rowErrors)
    if (Object.keys(nextErrors).length > 0 || Object.keys(rowErrors).length > 0) return

    setSubmitting(true)
    try {
      const response = await apiClient.post('/clients', {
        ...toClientPayload(values),
        devices: toDeviceSelectionsPayload(devices),
      })
      showSuccess(`Client ${response.data.clientName} added.`)
      setValues(EMPTY_CLIENT)
      setDevices([EMPTY_DEVICE_ROW])
      setErrors({})
      setDeviceErrors({})
      await loadInStock()
    } catch (err) {
      showError(err.message || 'Failed to add client.')
    } finally {
      setSubmitting(false)
    }
  }

  return {
    fileActions: { onImport: fileImport.openImport },
    importModalProps: fileImport.modalProps,
    values,
    errors,
    devices,
    deviceErrors,
    submitting,
    employeeOptions,
    getDeviceOptions,
    setField,
    setDeviceField,
    selectDevice,
    addDeviceRow,
    removeDeviceRow,
    handleSubmit,
  }
}
