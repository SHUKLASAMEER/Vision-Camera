import Modal from '@/shared/components/Modal'
import Field from '@/shared/components/Field'
import Button from '@/shared/components/Button'
import { EMPLOYEE_STATUS_OPTIONS } from '@/modules/employee/models/employee.model'

function EmployeeFormModal({
  open,
  isEditing,
  values,
  errors,
  submitting,
  onChange,
  onSubmit,
  onClose,
}) {
  return (
    <Modal open={open} title={isEditing ? 'Edit Employee' : 'Add Employee'} onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Employee ID"
            placeholder="e.g. EMP001"
            className="sm:col-span-2"
            value={values.employeeId}
            onChange={(e) => onChange('employeeId', e.target.value)}
            error={errors.employeeId}
          />
          <Field
            label="Full Name"
            className="sm:col-span-2"
            value={values.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
            error={errors.fullName}
          />
          <Field
            label="Phone Number"
            value={values.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            error={errors.phone}
          />
          <Field
            label="Email Address"
            type="email"
            value={values.email}
            onChange={(e) => onChange('email', e.target.value)}
            error={errors.email}
          />
          <Field
            label="Home Address"
            className="sm:col-span-2"
            value={values.address}
            onChange={(e) => onChange('address', e.target.value)}
            error={errors.address}
          />
          <Field
            label="Designation"
            value={values.designation}
            onChange={(e) => onChange('designation', e.target.value)}
          />
          <Field
            label="Department"
            value={values.department}
            onChange={(e) => onChange('department', e.target.value)}
          />
          <Field
            label="Status"
            type="select"
            placeholder="Status"
            options={EMPLOYEE_STATUS_OPTIONS}
            value={values.status}
            onChange={(e) => onChange('status', e.target.value)}
          />
        </div>

        <div className="flex justify-end gap-3 max-sm:*:flex-1">
          <Button variant="outline" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" loading={submitting}>
            {isEditing ? 'Save Changes' : 'Add Employee'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default EmployeeFormModal
