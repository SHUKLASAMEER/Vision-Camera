import { Plus } from 'lucide-react'
import PageHeader from '@/shared/components/PageHeader'
import Button from '@/shared/components/Button'
import Field from '@/shared/components/Field'
import Table from '@/shared/components/Table'
import ConfirmDialog from '@/shared/components/ConfirmDialog'
import DetailsModal from '@/shared/components/DetailsModal'
import EmployeeFormModal from '@/modules/employee/views/components/EmployeeFormModal'
import { useEmployeePresenter } from '@/modules/employee/presenters/useEmployeePresenter'

function EmployeeView() {
  const {
    rows,
    columns,
    loading,
    filters,
    onFilterChange,
    onAddNew,
    confirmDialogProps,
    detailsModalProps,
    form,
  } = useEmployeePresenter()

  return (
    <div>
      <PageHeader
        title="Employee Management"
        subtitle="Add, update, and manage employee records across the organization."
        action={
          <Button onClick={onAddNew}>
            <Plus size={16} />
            Add Employee
          </Button>
        }
      />

      <div className="mt-6 grid grid-cols-3 gap-4">
        <Field
          label="Search"
          placeholder="Search by name, email, or phone..."
          className="col-span-2"
          value={filters.q}
          onChange={(e) => onFilterChange('q', e.target.value)}
        />
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="rounded-xl border border-gray-200 py-16 text-center text-sm text-gray-400">
            Loading employees…
          </div>
        ) : rows.length === 0 && !filters.q ? (
          <div className="rounded-xl border border-gray-200 py-16 text-center">
            <p className="text-sm font-medium text-gray-500">No Employees Found</p>
            <p className="mt-1 text-sm text-gray-400">
              Click "Add Employee" to create your first employee.
            </p>
          </div>
        ) : (
          <Table columns={columns} data={rows} />
        )}
      </div>

      <EmployeeFormModal {...form} />
      <DetailsModal {...detailsModalProps} />
      <ConfirmDialog {...confirmDialogProps} confirmLabel="Delete" />
    </div>
  )
}

export default EmployeeView
