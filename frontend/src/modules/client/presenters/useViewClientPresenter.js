import { useCallback, useEffect, useMemo, useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'
import { useToast } from '@/shared/hooks/useToast'
import { useConfirmDialog } from '@/shared/hooks/useConfirmDialog'
import { toSearchableOptions } from '@/shared/utils/searchableOptions'
import { CONDITION_OPTIONS } from '@/modules/inventory/models/inventory.model'
import { getClientStats } from '@/modules/client/models/clientStats.model'
import { getExtraFieldNames } from '@/shared/utils/extraFields'
import { useExportPresenter } from '@/shared/presenters/useExportPresenter'
import { CLIENT_EXPORT_COLUMNS } from '@/modules/client/models/clientExport.columns'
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

  const [allDevicesOpen, setAllDevicesOpen] = useState(false)
  const [allDevicesClientName, setAllDevicesClientName] = useState('')
  const [allDevicesItems, setAllDevicesItems] = useState([])
  const [allDevicesLoading, setAllDevicesLoading] = useState(false)
  const [allDevicesSearch, setAllDevicesSearch] = useState('')
  const [allDevicesPartName, setAllDevicesPartName] = useState('')
  const [allDevicesStatus, setAllDevicesStatus] = useState('')
  const [expandedDeviceId, setExpandedDeviceId] = useState(null)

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

  const fileActions = useExportPresenter({
    endpoint: '/clients',
    fileName: 'clients',
    columns: CLIENT_EXPORT_COLUMNS,
  })
  const extraFieldNames = useMemo(() => getExtraFieldNames(clients), [clients])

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

  const setEditExtraField = (name, value) => {
    setEditValues((prev) => ({ ...prev, extraFields: { ...prev.extraFields, [name]: value } }))
  }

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

  // "View All Devices" loads every sold-inventory unit tied to this client
  // (no productName filter) — the same live repository the per-device modal
  // reads from, so edits/deletes there are reflected the next time this opens.
  const openAllDevices = async (client) => {
    setAllDevicesClientName(client.clientName)
    setAllDevicesOpen(true)
    setAllDevicesSearch('')
    setAllDevicesPartName('')
    setAllDevicesStatus('')
    setExpandedDeviceId(null)
    setAllDevicesLoading(true)
    try {
      const response = await apiClient.get('/inventory/sold', { clientName: client.clientName })
      setAllDevicesItems(response.data)
    } catch (err) {
      showError(err.message || 'Failed to load assigned devices.')
      setAllDevicesItems([])
    } finally {
      setAllDevicesLoading(false)
    }
  }
  const closeAllDevices = () => setAllDevicesOpen(false)
  const toggleExpandedDevice = (id) => {
    setExpandedDeviceId((prev) => (prev === id ? null : id))
  }

  const allDevicesPartNameOptions = useMemo(
    () => toSearchableOptions(allDevicesItems, 'productName'),
    [allDevicesItems],
  )

  const filteredAllDevices = useMemo(() => {
    const q = allDevicesSearch.trim().toLowerCase()
    return allDevicesItems.filter((item) => {
      const matchesSearch =
        !q ||
        [item.terminalId, item.productName, item.partCode].some((field) =>
          String(field ?? '').toLowerCase().includes(q),
        )
      const matchesPartName = !allDevicesPartName || item.productName === allDevicesPartName
      const matchesStatus = !allDevicesStatus || item.condition === allDevicesStatus
      return matchesSearch && matchesPartName && matchesStatus
    })
  }, [allDevicesItems, allDevicesSearch, allDevicesPartName, allDevicesStatus])

  return {
    fileActions,
    stats: getClientStats(clients),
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
    onViewAllDevices: openAllDevices,
    confirmDialogProps,
    editForm: {
      open: editOpen,
      values: editValues,
      errors: editErrors,
      submitting: editSubmitting,
      employeeOptions,
      onClose: closeEdit,
      extraFieldNames,
      onChange: setEditField,
      onChangeExtra: setEditExtraField,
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
    allDevicesModal: {
      open: allDevicesOpen,
      clientName: allDevicesClientName,
      items: filteredAllDevices,
      hasAnyDevices: allDevicesItems.length > 0,
      loading: allDevicesLoading,
      search: allDevicesSearch,
      partNameOptions: allDevicesPartNameOptions,
      partNameFilter: allDevicesPartName,
      statusOptions: CONDITION_OPTIONS,
      statusFilter: allDevicesStatus,
      expandedId: expandedDeviceId,
      onSearchChange: setAllDevicesSearch,
      onPartNameFilterChange: setAllDevicesPartName,
      onStatusFilterChange: setAllDevicesStatus,
      onToggleExpand: toggleExpandedDevice,
      onClose: closeAllDevices,
    },
  }
}
