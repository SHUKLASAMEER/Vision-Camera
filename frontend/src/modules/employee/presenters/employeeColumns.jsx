import StatusBadge from '@/shared/components/StatusBadge'
import InitialsAvatar from '@/shared/components/InitialsAvatar'
import ContactLink from '@/shared/components/ContactLink'
import DropdownMenu from '@/shared/components/DropdownMenu'

export function getEmployeeColumns({ onView, onEdit, onDelete }) {
  return [
    { key: 'employeeId', label: 'Employee ID', card: 'field' },
    {
      key: 'fullName',
      label: 'Full Name',
      card: 'title',
      render: (row) => (
        <span className="flex min-w-0 items-center gap-3">
          <InitialsAvatar name={row.fullName} />
          <span className="min-w-0 font-semibold text-gray-900 max-md:break-words md:truncate">{row.fullName}</span>
        </span>
      ),
    },
    {
      key: 'email',
      label: 'Email',
      card: 'field',
      isWide: true,
      render: (row) => <ContactLink type="email" value={row.email} />,
    },
    {
      key: 'phone',
      label: 'Phone',
      card: 'field',
      render: (row) => <ContactLink type="phone" value={row.phone} />,
    },
    { key: 'department', label: 'Department', card: 'field' },
    { key: 'designation', label: 'Designation', card: 'field' },
    {
      key: 'status',
      label: 'Status',
      card: 'badge',
      render: (row) => (
        <StatusBadge tone={row.status === 'Inactive' ? 'bad' : 'good'}>{row.status}</StatusBadge>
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
