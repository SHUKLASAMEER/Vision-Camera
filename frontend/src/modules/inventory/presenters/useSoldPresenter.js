import { useCallback, useEffect, useMemo, useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'
import { useToast } from '@/shared/hooks/useToast'
import { useConfirmDialog } from '@/shared/hooks/useConfirmDialog'
import { toSearchableOptions } from '@/shared/utils/searchableOptions'
import { getExtraFieldNames, toExtraDetails } from '@/shared/utils/extraFields'
import { useExportPresenter } from '@/shared/presenters/useExportPresenter'
import { useImportPresenter } from '@/shared/presenters/useImportPresenter'
import { SOLD_EXPORT_COLUMNS } from '@/modules/inventory/models/inventoryExport.columns'
import { SOLD_IMPORT_SCHEMA } from '@/modules/inventory/models/soldImport.schema'
import { getSoldStats } from '@/modules/inventory/models/inventoryStats.model'
import { getSoldColumns } from '@/modules/inventory/presenters/soldColumns'
import {
  toSoldFormValues,
  toSoldPayload,
  toSellFormValues,
  toSellPayload,
  validateSellForm,
  CONDITION_OPTIONS,
} from '@/modules/inventory/models/inventory.model'

const INITIAL_FILTERS = { clientName: '', partCode: '', condition: '', productName: '' }

function validateSoldForm(values) {
  const errors = {}
  if (!values.productName) errors.productName = 'Product name is required.'
  if (!values.clientName) errors.clientName = 'Client name is required.'
  if (!values.sellerName) errors.sellerName = 'Seller name is required.'
  return errors
}

export function useSoldPresenter() {
  const { showSuccess, showError, showInfo } = useToast()
  const { confirm, dialogProps: confirmDialogProps } = useConfirmDialog()

  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const [sort, setSort] = useState({ sortBy: '', sortDir: 'asc' })

  // Edit-existing-sold-record modal (Terminal ID is fixed once a sale exists).
  const [formOpen, setFormOpen] = useState(false)
  const [formValues, setFormValues] = useState(toSoldFormValues())
  const [formErrors, setFormErrors] = useState({})
  const [formSubmitting, setFormSubmitting] = useState(false)
  const [editingId, setEditingId] = useState(null)

  // Add New — sells an existing in-stock Terminal ID rather than creating a
  // disconnected manual record (fixes the missing Terminal ID field bug).
  const [addOpen, setAddOpen] = useState(false)
  const [inStockOptions, setInStockOptions] = useState([])
  const [selectedInStockId, setSelectedInStockId] = useState('')
  const [addValues, setAddValues] = useState(toSellFormValues())
  const [addErrors, setAddErrors] = useState({})
  const [addSubmitting, setAddSubmitting] = useState(false)

  const [viewingItem, setViewingItem] = useState(null)
  const [clientDetails, setClientDetails] = useState(null)
  const [clientDetailsOpen, setClientDetailsOpen] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const response = await apiClient.get('/inventory/sold', { ...filters, ...sort })
      setRows(response.data)
    } catch (err) {
      showError(err.message || 'Failed to load sold inventory.')
    } finally {
      setLoading(false)
    }
  }, [filters, sort, showError])

  useEffect(() => {
    load()
  }, [load])

  const productNameOptions = useMemo(
    () => toSearchableOptions(rows, 'productName', ['partCode']),
    [rows],
  )
  const partCodeOptions = useMemo(
    () => toSearchableOptions(rows, 'partCode', ['productName']),
    [rows],
  )

  const extraFieldNames = useMemo(() => getExtraFieldNames(rows), [rows])

  const fileImport = useImportPresenter({ schema: SOLD_IMPORT_SCHEMA, onImported: load })
  const fileExport = useExportPresenter({
    endpoint: '/inventory/sold',
    fileName: 'sold',
    columns: SOLD_EXPORT_COLUMNS,
  })

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleSort = (key) => {
    setSort((prev) => ({
      sortBy: key,
      sortDir: prev.sortBy === key && prev.sortDir === 'asc' ? 'desc' : 'asc',
    }))
  }

  // --- Edit existing sold record ---

  const openEditForm = (item) => {
    setEditingId(item.id)
    setFormValues(toSoldFormValues(item))
    setFormErrors({})
    setFormOpen(true)
  }

  const closeForm = () => setFormOpen(false)

  const setFormField = (key, value) => {
    setFormValues((prev) => ({ ...prev, [key]: value }))
  }

  const setFormExtraField = (name, value) => {
    setFormValues((prev) => ({ ...prev, extraFields: { ...prev.extraFields, [name]: value } }))
  }

  const submitForm = async (event) => {
    event.preventDefault()
    const errors = validateSoldForm(formValues)
    setFormErrors(errors)
    if (Object.keys(errors).length > 0) return

    setFormSubmitting(true)
    try {
      await apiClient.put(`/inventory/sold/${editingId}`, toSoldPayload(formValues))
      showSuccess('Sold record updated.')
      setFormOpen(false)
      await load()
    } catch (err) {
      showError(err.message || 'Failed to update sold record.')
    } finally {
      setFormSubmitting(false)
    }
  }

  // --- Add New: sell an existing Terminal ID from in-stock ---

  const openAddFromStock = async () => {
    setSelectedInStockId('')
    setAddValues(toSellFormValues())
    setAddErrors({})
    setAddOpen(true)
    try {
      const response = await apiClient.get('/inventory/in-stock')
      setInStockOptions(response.data)
    } catch (err) {
      showError(err.message || 'Failed to load in-stock inventory.')
    }
  }

  const closeAddFromStock = () => setAddOpen(false)

  const selectedInStockItem =
    inStockOptions.find((item) => String(item.id) === String(selectedInStockId)) ?? null

  // Searchable Terminal ID options — matchable by terminal id, part name, or
  // part code (mirrors the Part Name/Code dropdowns' multi-field search).
  const terminalOptions = useMemo(
    () =>
      inStockOptions.map((item) => ({
        value: item.id,
        label: `${item.terminalId} — ${item.partName} (Qty: ${item.qty})`,
        keywords: `${item.terminalId} ${item.partName} ${item.partCode}`,
      })),
    [inStockOptions],
  )

  const selectTerminal = (id) => {
    setSelectedInStockId(id)
    const item = inStockOptions.find((option) => String(option.id) === String(id))
    setAddValues((prev) => ({ ...prev, qty: item?.qty ?? '' }))
    setAddErrors({})
  }

  const setAddField = (key, value) => {
    setAddValues((prev) => ({ ...prev, [key]: value }))
  }

  const submitAddFromStock = async (event) => {
    event.preventDefault()

    const errors = {}
    if (!selectedInStockId || !selectedInStockItem) {
      errors.terminalId = 'Select a valid Terminal ID from in-stock inventory.'
    }
    Object.assign(errors, validateSellForm(addValues, selectedInStockItem?.qty ?? 0))
    setAddErrors(errors)
    if (Object.keys(errors).length > 0) return

    setAddSubmitting(true)
    try {
      await apiClient.post(
        `/inventory/in-stock/${selectedInStockId}/sell`,
        toSellPayload(addValues),
      )
      showSuccess('Item marked as sold.')
      setAddOpen(false)
      await load()
    } catch (err) {
      showError(err.message || 'Failed to sell item.')
    } finally {
      setAddSubmitting(false)
    }
  }

  // --- Delete / restore ---

  const handleDelete = async (item) => {
    const ok = await confirm({
      title: 'Delete sold record?',
      message: `This will permanently remove the sold record for ${item.productName} (${item.clientName}).`,
    })
    if (!ok) return

    try {
      await apiClient.delete(`/inventory/sold/${item.id}`)
      showSuccess('Sold record deleted.')
      await load()
    } catch (err) {
      showError(err.message || 'Failed to delete sold record.')
    }
  }

  const handleRestore = async (item) => {
    const ok = await confirm({
      title: 'Restore to in-stock?',
      message: `This will move ${item.qty} unit(s) of ${item.productName} back into in-stock inventory.`,
    })
    if (!ok) return

    try {
      await apiClient.post(`/inventory/sold/${item.id}/restore`)
      showSuccess('Item restored to in-stock inventory.')
      await load()
    } catch (err) {
      showError(err.message || 'Failed to restore item.')
    }
  }

  // --- View details / view client / print (three-dot menu actions) ---

  const openView = (item) => setViewingItem(item)
  const closeView = () => setViewingItem(null)

  const detailsModalProps = {
    open: Boolean(viewingItem),
    title: `Details — ${viewingItem?.productName ?? ''}`,
    onClose: closeView,
    fields: viewingItem
      ? [
          { label: 'Terminal ID', value: viewingItem.terminalId },
          { label: 'Product Name', value: viewingItem.productName },
          { label: 'Part Code', value: viewingItem.partCode },
          { label: 'Supplier', value: viewingItem.supplierName },
          { label: 'Quantity', value: viewingItem.qty },
          { label: 'Client Name', value: viewingItem.clientName },
          { label: 'Seller Name', value: viewingItem.sellerName },
          { label: 'Location', value: viewingItem.location },
          { label: 'Warrant End', value: viewingItem.warrantEnd },
          { label: 'Software Version', value: viewingItem.software },
          { label: 'Firmware Version', value: viewingItem.firmwareVersion },
          { label: 'Device Condition', value: viewingItem.condition },
          { label: 'Sale Date', value: viewingItem.saleDate },
          { label: 'Remarks', value: viewingItem.remarks },
          ...toExtraDetails(viewingItem),
        ]
      : [],
  }

  const handleViewClient = async (item) => {
    try {
      const response = await apiClient.get('/clients', { q: item.clientName })
      const match =
        response.data.find((client) => client.clientName === item.clientName) ?? response.data[0]
      if (!match) {
        showError(`No client record found for ${item.clientName}.`)
        return
      }
      setClientDetails(match)
      setClientDetailsOpen(true)
    } catch (err) {
      showError(err.message || 'Failed to load client details.')
    }
  }

  const closeClientDetails = () => setClientDetailsOpen(false)

  const clientDetailsModalProps = {
    open: clientDetailsOpen,
    title: `Client — ${clientDetails?.clientName ?? ''}`,
    onClose: closeClientDetails,
    fields: clientDetails
      ? [
          { label: 'Assign To', value: clientDetails.assignTo },
          { label: 'Client Name', value: clientDetails.clientName },
          { label: 'Phone', value: clientDetails.phone },
          { label: 'Location', value: clientDetails.location },
          { label: 'Company Name', value: clientDetails.companyName },
          { label: 'Devices Installed', value: clientDetails.devicesInstalled },
        ]
      : [],
  }

  const handlePrint = (item) => {
    showInfo(`Print Details for ${item.productName} is not implemented yet.`)
  }

  const columns = getSoldColumns({
    extraFieldNames,
    onView: openView,
    onEdit: openEditForm,
    onViewClient: handleViewClient,
    onPrint: handlePrint,
    onRestore: handleRestore,
    onDelete: handleDelete,
  })

  return {
    rows,
    stats: getSoldStats(rows),
    onView: openView,
    columns,
    loading,
    filters,
    productNameOptions,
    partCodeOptions,
    conditionOptions: CONDITION_OPTIONS,
    sort,
    onFilterChange: handleFilterChange,
    onSort: handleSort,
    onAddNew: openAddFromStock,
    fileActions: { ...fileExport, onImport: fileImport.openImport },
    importModalProps: fileImport.modalProps,
    confirmDialogProps,
    detailsModalProps,
    clientDetailsModalProps,
    form: {
      open: formOpen,
      values: formValues,
      errors: formErrors,
      submitting: formSubmitting,
      isEditing: true,
      onClose: closeForm,
      extraFieldNames,
      onChange: setFormField,
      onChangeExtra: setFormExtraField,
      onSubmit: submitForm,
    },
    addForm: {
      open: addOpen,
      terminalOptions,
      selectedId: selectedInStockId,
      selectedItem: selectedInStockItem,
      values: addValues,
      errors: addErrors,
      submitting: addSubmitting,
      onSelectTerminal: selectTerminal,
      onClose: closeAddFromStock,
      onChange: setAddField,
      onSubmit: submitAddFromStock,
    },
  }
}
