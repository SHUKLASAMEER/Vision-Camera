import { useCallback, useEffect, useMemo, useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'
import { useToast } from '@/shared/hooks/useToast'
import { useConfirmDialog } from '@/shared/hooks/useConfirmDialog'
import { toSearchableOptions } from '@/shared/utils/searchableOptions'
import {
  toClientFormValues,
  toClientPayload,
  toAssignedDevicesFormValues,
  toAssignedDevicesPayload,
} from '@/modules/client/models/client.model'

const INITIAL_FILTERS = { q: '', clientName: '', location: '' }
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

export function useViewClientPresenter() {
  const { showSuccess, showError } = useToast()
  const { confirm, dialogProps: confirmDialogProps } = useConfirmDialog()

  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const [employees, setEmployees] = useState([])

  const [editOpen, setEditOpen] = useState(false)
  const [editValues, setEditValues] = useState(toClientFormValues())
  const [editErrors, setEditErrors] = useState({})
  const [editSubmitting, setEditSubmitting] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [devicesOpen, setDevicesOpen] = useState(false)
  const [deviceRows, setDeviceRows] = useState([EMPTY_DEVICE_ROW])
  const [devicesSubmitting, setDevicesSubmitting] = useState(false)
  const [assigningClient, setAssigningClient] = useState(null)

  const [deviceDetailsOpen, setDeviceDetailsOpen] = useState(false)
  const [deviceDetailsTitle, setDeviceDetailsTitle] = useState('')
  const [deviceDetailsItems, setDeviceDetailsItems] = useState([])
  const [deviceDetailsLoading, setDeviceDetailsLoading] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const response = await apiClient.get('/clients', filters)
      setClients(response.data)
    } catch (err) {
      showError(err.message || 'Failed to load clients.')
    } finally {
      setLoading(false)
    }
  }, [filters, showError])

  useEffect(() => {
    load()
  }, [load])

  useEffect(() => {
    apiClient
      .get('/employees')
      .then((response) => setEmployees(response.data))
      .catch(() => setEmployees([]))
  }, [])

  const clientNameOptions = useMemo(() => toSearchableOptions(clients, 'clientName'), [clients])
  const locationOptions = useMemo(() => toSearchableOptions(clients, 'location'), [clients])
  const employeeOptions = useMemo(() => toSearchableOptions(employees, 'fullName'), [employees])

  const handleFilterChange = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }))

  const openEdit = (client) => {
    setEditingId(client.id)
    setEditValues(toClientFormValues(client))
    setEditErrors({})
    setEditOpen(true)
  }
  const closeEdit = () => setEditOpen(false)
  const setEditField = (key, value) => setEditValues((prev) => ({ ...prev, [key]: value }))

  const submitEdit = async (event) => {
    event.preventDefault()
    const errors = validateClientForm(editValues)
    setEditErrors(errors)
    if (Object.keys(errors).length > 0) return

    setEditSubmitting(true)
    try {
      await apiClient.put(`/clients/${editingId}`, toClientPayload(editValues))
      showSuccess('Client updated.')
      setEditOpen(false)
      await load()
    } catch (err) {
      showError(err.message || 'Failed to update client.')
    } finally {
      setEditSubmitting(false)
    }
  }

  const handleDelete = async (client) => {
    const ok = await confirm({
      title: 'Delete client?',
      message: `This will permanently remove ${client.clientName} (${client.companyName}).`,
    })
    if (!ok) return

    try {
      await apiClient.delete(`/clients/${client.id}`)
      showSuccess('Client deleted.')
      await load()
    } catch (err) {
      showError(err.message || 'Failed to delete client.')
    }
  }

  const openAssignDevices = (client) => {
    setAssigningClient(client)
    setDeviceRows(toAssignedDevicesFormValues(client))
    setDevicesOpen(true)
  }
  const closeAssignDevices = () => setDevicesOpen(false)
  const setDeviceField = (index, key, value) => {
    setDeviceRows((prev) => prev.map((row, i) => (i === index ? { ...row, [key]: value } : row)))
  }
  const addDeviceRow = () => setDeviceRows((prev) => [...prev, EMPTY_DEVICE_ROW])
  const removeDeviceRow = (index) => setDeviceRows((prev) => prev.filter((_, i) => i !== index))

  const submitAssignDevices = async (event) => {
    event.preventDefault()
    const payload = toAssignedDevicesPayload(deviceRows)
    if (payload.length === 0) {
      showError('Add at least one device with a name and quantity.')
      return
    }

    setDevicesSubmitting(true)
    try {
      await apiClient.put(`/clients/${assigningClient.id}/devices`, { assignedDevices: payload })
      showSuccess('Assigned devices updated.')
      setDevicesOpen(false)
      await load()
    } catch (err) {
      showError(err.message || 'Failed to update assigned devices.')
    } finally {
      setDevicesSubmitting(false)
    }
  }

  // Devices are "installed" once sold to a client, so their live details
  // come from the Sold Inventory repository (via its existing service/API) —
  // matched by client name + device/part name, the same reference-by-name
  // pattern already used for Employee↔Client assignment.
  const openDeviceDetails = async (client, device) => {
    setDeviceDetailsTitle(`${device.deviceName} (${device.qty})`)
    setDeviceDetailsOpen(true)
    setDeviceDetailsLoading(true)
    try {
      const response = await apiClient.get('/inventory/sold', {
        clientName: client.clientName,
        productName: device.deviceName,
      })
      setDeviceDetailsItems(response.data)
    } catch (err) {
      showError(err.message || 'Failed to load device details.')
      setDeviceDetailsItems([])
    } finally {
      setDeviceDetailsLoading(false)
    }
  }
  const closeDeviceDetails = () => setDeviceDetailsOpen(false)

  return {
    clients,
    loading,
    filters,
    clientNameOptions,
    locationOptions,
    onFilterChange: handleFilterChange,
    onEdit: openEdit,
    onDelete: handleDelete,
    onAssignDevices: openAssignDevices,
    onViewDevice: openDeviceDetails,
    confirmDialogProps,
    editForm: {
      open: editOpen,
      values: editValues,
      errors: editErrors,
      submitting: editSubmitting,
      employeeOptions,
      onClose: closeEdit,
      onChange: setEditField,
      onSubmit: submitEdit,
    },
    devicesForm: {
      open: devicesOpen,
      client: assigningClient,
      rows: deviceRows,
      submitting: devicesSubmitting,
      onClose: closeAssignDevices,
      onChangeRow: setDeviceField,
      onAddRow: addDeviceRow,
      onRemoveRow: removeDeviceRow,
      onSubmit: submitAssignDevices,
    },
    deviceDetailsModal: {
      open: deviceDetailsOpen,
      title: deviceDetailsTitle,
      items: deviceDetailsItems,
      loading: deviceDetailsLoading,
      onClose: closeDeviceDetails,
    },
  }
}
