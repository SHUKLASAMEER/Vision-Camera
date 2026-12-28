import { useCallback, useEffect, useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'
import { useToast } from '@/shared/hooks/useToast'
import { useConfirmDialog } from '@/shared/hooks/useConfirmDialog'
import { getEmployeeStats } from '@/modules/employee/models/employeeStats.model'
import { getEmployeeColumns } from '@/modules/employee/presenters/employeeColumns'
import {
  toEmployeeFormValues,
  toEmployeePayload,
  validateEmployeeForm,
} from '@/modules/employee/models/employee.model'

const INITIAL_FILTERS = { q: '' }

export function useEmployeePresenter() {
  const { showSuccess, showError } = useToast()
  const { confirm, dialogProps: confirmDialogProps } = useConfirmDialog()

  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState(INITIAL_FILTERS)

  const [formOpen, setFormOpen] = useState(false)
  const [formValues, setFormValues] = useState(toEmployeeFormValues())
  const [formErrors, setFormErrors] = useState({})
  const [formSubmitting, setFormSubmitting] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [viewingItem, setViewingItem] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const response = await apiClient.get('/employees', filters)
      setRows(response.data)
    } catch (err) {
      showError(err.message || 'Failed to load employees.')
    } finally {
      setLoading(false)
    }
  }, [filters, showError])

  useEffect(() => {
    load()
  }, [load])

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const openAddForm = () => {
    setEditingId(null)
    setFormValues(toEmployeeFormValues())
    setFormErrors({})
    setFormOpen(true)
  }

  const openEditForm = (item) => {
    setEditingId(item.id)
    setFormValues(toEmployeeFormValues(item))
    setFormErrors({})
    setFormOpen(true)
  }

  const closeForm = () => setFormOpen(false)

  const setFormField = (key, value) => {
    setFormValues((prev) => ({ ...prev, [key]: value }))
  }

  const submitForm = async (event) => {
    event.preventDefault()
    const errors = validateEmployeeForm(formValues)
    const duplicateId = rows.find(
      (row) =>
        row.employeeId.toLowerCase() === formValues.employeeId.trim().toLowerCase() &&
        row.id !== editingId,
    )
    if (duplicateId) errors.employeeId = 'Employee ID already exists.'
    const duplicateEmail = rows.find(
      (row) =>
        row.email.toLowerCase() === formValues.email.trim().toLowerCase() &&
        row.id !== editingId,
    )
    if (duplicateEmail) errors.email = 'An employee with this email already exists.'
    setFormErrors(errors)
    if (Object.keys(errors).length > 0) return

    setFormSubmitting(true)
    try {
      const payload = toEmployeePayload(formValues)
      if (editingId) {
        await apiClient.put(`/employees/${editingId}`, payload)
        showSuccess('Employee updated.')
      } else {
        await apiClient.post('/employees', payload)
        showSuccess('Employee added.')
      }
      setFormOpen(false)
      await load()
    } catch (err) {
      showError(err.message || 'Failed to save employee.')
    } finally {
      setFormSubmitting(false)
    }
  }

  const handleDelete = async (item) => {
    const ok = await confirm({
      title: 'Delete employee?',
      message: `This will permanently remove ${item.fullName} (${item.employeeId}).`,
    })
    if (!ok) return

    try {
      await apiClient.delete(`/employees/${item.id}`)
      showSuccess('Employee deleted.')
      await load()
    } catch (err) {
      showError(err.message || 'Failed to delete employee.')
    }
  }

  const openView = (item) => setViewingItem(item)
  const closeView = () => setViewingItem(null)

  const detailsModalProps = {
    open: Boolean(viewingItem),
    title: `Details — ${viewingItem?.fullName ?? ''}`,
    onClose: closeView,
    fields: viewingItem
      ? [
          { label: 'Employee ID', value: viewingItem.employeeId },
          { label: 'Full Name', value: viewingItem.fullName },
          { label: 'Phone', value: viewingItem.phone },
          { label: 'Email', value: viewingItem.email },
          { label: 'Address', value: viewingItem.address },
          { label: 'Designation', value: viewingItem.designation },
          { label: 'Department', value: viewingItem.department },
          { label: 'Status', value: viewingItem.status },
        ]
      : [],
  }

  const columns = getEmployeeColumns({
    onView: openView,
    onEdit: openEditForm,
    onDelete: handleDelete,
  })

  return {
    rows,
    stats: getEmployeeStats(rows),
    onView: openView,
    columns,
    loading,
    filters,
    onFilterChange: handleFilterChange,
    onAddNew: openAddForm,
    confirmDialogProps,
    detailsModalProps,
    form: {
      open: formOpen,
      values: formValues,
      errors: formErrors,
      submitting: formSubmitting,
      isEditing: Boolean(editingId),
      onClose: closeForm,
      onChange: setFormField,
      onSubmit: submitForm,
    },
  }
}
