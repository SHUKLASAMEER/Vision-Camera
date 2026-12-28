import { Plus } from 'lucide-react'
import StateMessage from '@/shared/components/StateMessage'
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
    stats,
    onView,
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
        stats={stats}
        action={
          <Button className="max-sm:w-full" onClick={onAddNew}>
            <Plus size={16} />
            Add Employee
          </Button>
        }
      />

      <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-panel sm:mt-5 sm:p-5">
        <Field
          label="Search"
          type="search"
          placeholder="Search by name, email, or phone..."
          className="sm:max-w-xl"
          value={filters.q}
          onChange={(e) => onFilterChange('q', e.target.value)}
        />
      </div>

      <div className="mt-4 sm:mt-5">
        {loading ? (
          <StateMessage loading title="Loading employees…" />
        ) : rows.length === 0 && !filters.q ? (
          <StateMessage
            title="No employees yet"
            hint='Use "Add Employee" to create your first employee.'
          />
        ) : (
          <Table columns={columns} data={rows} onView={onView} />
        )}
      </div>

      <EmployeeFormModal {...form} />
      <DetailsModal {...detailsModalProps} />
      <ConfirmDialog {...confirmDialogProps} confirmLabel="Delete" />
    </div>
  )
}

export default EmployeeView
