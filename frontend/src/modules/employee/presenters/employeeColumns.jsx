import DropdownMenu from '@/shared/components/DropdownMenu'

export function getEmployeeColumns({ onView, onEdit, onDelete }) {
  return [
    { key: 'employeeCode', label: 'Employee ID' },
    { key: 'fullName', label: 'Full Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'department', label: 'Department' },
    { key: 'designation', label: 'Designation' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <span
          className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium ${
            row.status === 'Inactive'
              ? 'bg-red-50 text-red-600'
              : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: 'action',
      label: '',
      render: (row) => (
        <DropdownMenu
          items={[
            { label: 'View Details', onClick: () => onView(row) },
            { label: 'Edit', onClick: () => onEdit(row) },
            { label: 'Delete', onClick: () => onDelete(row), danger: true },
          ]}
        />
      ),
    },
  ]
}
