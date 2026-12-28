import { useCallback, useEffect, useMemo, useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'
import { useToast } from '@/shared/hooks/useToast'
import { useConfirmDialog } from '@/shared/hooks/useConfirmDialog'
import { toSearchableOptions } from '@/shared/utils/searchableOptions'
import { getInStockColumns } from '@/modules/inventory/presenters/inStockColumns'
import { getExtraFieldNames, toExtraDetails } from '@/shared/utils/extraFields'
import { useExportPresenter } from '@/shared/presenters/useExportPresenter'
import { useImportPresenter } from '@/shared/presenters/useImportPresenter'
import { STOCK_EXPORT_COLUMNS } from '@/modules/inventory/models/inventoryExport.columns'
import { STOCK_IMPORT_SCHEMA } from '@/modules/inventory/models/stockImport.schema'
import { useQrLabelPresenter } from '@/modules/inventory/presenters/useQrLabelPresenter'
import { getStockStats } from '@/modules/inventory/models/inventoryStats.model'
import { useQrScanPresenter } from '@/modules/inventory/presenters/useQrScanPresenter'
import {
  toInStockFormValues,
  toInStockPayload,
  toSellFormValues,
  toSellPayload,
  validateSellForm,
} from '@/modules/inventory/models/inventory.model'

const INITIAL_FILTERS = { partName: '', partCode: '', supplierName: '', purchaseDate: '' }

function validateInStockForm(values) {
  const errors = {}
  if (!values.partName) errors.partName = 'Part name is required.'
  if (!values.partCode) errors.partCode = 'Part code is required.'
  if (!values.supplierName) errors.supplierName = 'Supplier name is required.'
  if (values.qty === '' || Number.isNaN(Number(values.qty)) || Number(values.qty) < 0) {
    errors.qty = 'Enter a valid non-negative quantity.'
  }
  return errors
}

export function useInStockPresenter() {
  const { showSuccess, showError, showInfo } = useToast()
  const { confirm, dialogProps: confirmDialogProps } = useConfirmDialog()

  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const [sort, setSort] = useState({ sortBy: '', sortDir: 'asc' })

  const [formOpen, setFormOpen] = useState(false)
  const [formValues, setFormValues] = useState(toInStockFormValues())
  const [formErrors, setFormErrors] = useState({})
  const [formSubmitting, setFormSubmitting] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [sellOpen, setSellOpen] = useState(false)
  const [sellValues, setSellValues] = useState(toSellFormValues())
  const [sellErrors, setSellErrors] = useState({})
  const [sellSubmitting, setSellSubmitting] = useState(false)
  const [sellingItem, setSellingItem] = useState(null)

  const [viewingItem, setViewingItem] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const response = await apiClient.get('/inventory/in-stock', { ...filters, ...sort })
      setRows(response.data)
    } catch (err) {
      showError(err.message || 'Failed to load in-stock inventory.')
    } finally {
      setLoading(false)
    }
  }, [filters, sort, showError])

  useEffect(() => {
    load()
  }, [load])

  // Searchable-dropdown options (name matches by name+code, code matches by
  // code+name) — memoized so filtering in SearchableSelect only recomputes
  // when the fetched rows actually change, not on every render.
  const partNameOptions = useMemo(
    () => toSearchableOptions(rows, 'partName', ['partCode']),
    [rows],
  )
  const partCodeOptions = useMemo(
    () => toSearchableOptions(rows, 'partCode', ['partName']),
    [rows],
  )

  const extraFieldNames = useMemo(() => getExtraFieldNames(rows), [rows])

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleSort = (key) => {
    setSort((prev) => ({
      sortBy: key,
      sortDir: prev.sortBy === key && prev.sortDir === 'asc' ? 'desc' : 'asc',
    }))
  }

  const openAddForm = () => {
    setEditingId(null)
    setFormValues(toInStockFormValues())
    setFormErrors({})
    setFormOpen(true)
  }

  const openEditForm = (item) => {
    setEditingId(item.id)
    setFormValues(toInStockFormValues(item))
    setFormErrors({})
    setFormOpen(true)
  }

  // A supplier's own QR only carries a code. A known product opens with one
  // more unit filled in; an unknown one opens as a new item with that code.
  const openScannedForm = ({ code, match }) => {
    if (match) {
      openEditForm({ ...match, qty: match.qty + 1 })
      showInfo(`${match.partName} found. Quantity raised by 1, save to confirm.`)
      return
    }
    openAddForm()
    setFormValues({ ...toInStockFormValues(), partCode: code, qty: 1 })
    showInfo('Code scanned. Fill in the remaining details to add it.')
  }

  const qrScan = useQrScanPresenter({ onAdded: load, onNeedsDetails: openScannedForm })
  const qrLabel = useQrLabelPresenter()
  const fileImport = useImportPresenter({ schema: STOCK_IMPORT_SCHEMA, onImported: load })
  const fileExport = useExportPresenter({
    endpoint: '/inventory/in-stock',
    fileName: 'in-stock',
    columns: STOCK_EXPORT_COLUMNS,
  })

  const closeForm = () => setFormOpen(false)

  const setFormField = (key, value) => {
    setFormValues((prev) => ({ ...prev, [key]: value }))
  }

  const setFormExtraField = (name, value) => {
    setFormValues((prev) => ({ ...prev, extraFields: { ...prev.extraFields, [name]: value } }))
  }

  const submitForm = async (event) => {
    event.preventDefault()
    const errors = validateInStockForm(formValues)
    setFormErrors(errors)
    if (Object.keys(errors).length > 0) return

    setFormSubmitting(true)
    try {
      const payload = toInStockPayload(formValues)
      if (editingId) {
        await apiClient.put(`/inventory/in-stock/${editingId}`, payload)
        showSuccess('In-stock item updated.')
      } else {
        await apiClient.post('/inventory/in-stock', payload)
        showSuccess('In-stock item added.')
      }
      setFormOpen(false)
      await load()
    } catch (err) {
      showError(err.message || 'Failed to save in-stock item.')
    } finally {
      setFormSubmitting(false)
    }
  }

  const handleDelete = async (item) => {
    const ok = await confirm({
      title: 'Delete inventory item?',
      message: `This will permanently remove ${item.partName} (Terminal ${item.terminalId}) from in-stock inventory.`,
    })
    if (!ok) return

    try {
      await apiClient.delete(`/inventory/in-stock/${item.id}`)
      showSuccess('In-stock item deleted.')
      await load()
    } catch (err) {
      showError(err.message || 'Failed to delete in-stock item.')
    }
  }

  const openSellForm = (item) => {
    setSellingItem(item)
    setSellValues(toSellFormValues(item))
    setSellErrors({})
    setSellOpen(true)
  }

  const closeSellForm = () => setSellOpen(false)

  const setSellField = (key, value) => {
    setSellValues((prev) => ({ ...prev, [key]: value }))
  }

  const submitSellForm = async (event) => {
    event.preventDefault()
    const errors = validateSellForm(sellValues, sellingItem?.qty ?? 0)
    setSellErrors(errors)
    if (Object.keys(errors).length > 0) return

    setSellSubmitting(true)
    try {
      const payload = toSellPayload(sellValues)
      await apiClient.post(`/inventory/in-stock/${sellingItem.id}/sell`, payload)
      showSuccess(`Marked ${sellingItem.partName} as sold.`)
      setSellOpen(false)
      await load()
    } catch (err) {
      showError(err.message || 'Failed to mark item as sold.')
    } finally {
      setSellSubmitting(false)
    }
  }

  const openView = (item) => setViewingItem(item)
  const closeView = () => setViewingItem(null)

  const detailsModalProps = {
    open: Boolean(viewingItem),
    title: `Details — ${viewingItem?.partName ?? ''}`,
    onClose: closeView,
    fields: viewingItem
      ? [
          { label: 'Terminal ID', value: viewingItem.terminalId },
          { label: 'Part Name', value: viewingItem.partName },
          { label: 'Part Code', value: viewingItem.partCode },
          { label: 'Supplier', value: viewingItem.supplierName },
          { label: 'Quantity', value: viewingItem.qty },
          { label: 'Purchase Date', value: viewingItem.purchaseDate },
          { label: 'Warranty End', value: viewingItem.warrantyEnd },
          { label: 'Status', value: viewingItem.status },
          { label: 'Location', value: viewingItem.location },
          { label: 'Notes', value: viewingItem.notes },
          ...toExtraDetails(viewingItem),
        ]
      : [],
  }

  const columns = getInStockColumns({
    rows,
    extraFieldNames,
    onView: openView,
    onEdit: openEditForm,
    onDelete: handleDelete,
    onSell: openSellForm,
    onCreateLabel: qrLabel.openForm,
  })

  return {
    rows,
    stats: getStockStats(rows),
    onView: openView,
    columns,
    loading,
    filters,
    partNameOptions,
    partCodeOptions,
    sort,
    onFilterChange: handleFilterChange,
    onSort: handleSort,
    onAddNew: openAddForm,
    fileActions: { ...fileExport, onImport: fileImport.openImport },
    importModalProps: fileImport.modalProps,
    onScanQr: qrScan.openScanner,
    onCreateLabels: () => qrLabel.openForm(),
    qrScanModalProps: qrScan.modalProps,
    qrLabelModalProps: qrLabel.modalProps,
    confirmDialogProps,
    detailsModalProps,
    form: {
      open: formOpen,
      values: formValues,
      errors: formErrors,
      submitting: formSubmitting,
      isEditing: Boolean(editingId),
      onClose: closeForm,
      extraFieldNames,
      onChange: setFormField,
      onChangeExtra: setFormExtraField,
      onSubmit: submitForm,
    },
    sellForm: {
      open: sellOpen,
      values: sellValues,
      errors: sellErrors,
      submitting: sellSubmitting,
      item: sellingItem,
      onClose: closeSellForm,
      onChange: setSellField,
      onSubmit: submitSellForm,
    },
  }
}
