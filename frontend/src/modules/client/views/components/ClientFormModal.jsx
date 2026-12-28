import Modal from '@/shared/components/Modal'
import Field from '@/shared/components/Field'
import SearchableSelect from '@/shared/components/SearchableSelect'
import ExtraFieldInputs from '@/shared/components/ExtraFieldInputs'
import Button from '@/shared/components/Button'

function ClientFormModal({
  open,
  values,
  errors,
  submitting,
  employeeOptions,
  extraFieldNames,
  onChange,
  onChangeExtra,
  onSubmit,
  onClose,
}) {
  return (
    <Modal open={open} title="Edit Client" onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <SearchableSelect
            label="Assign"
            placeholder={
              (employeeOptions ?? []).length === 0 ? 'No Employees Available' : 'Assign Employee'
            }
            options={employeeOptions}
            value={values.assignTo}
            onChange={(value) => onChange('assignTo', value)}
            error={errors.assignTo}
            disabled={(employeeOptions ?? []).length === 0}
          />
          <Field
            label="Client Name"
            value={values.clientName}
            onChange={(e) => onChange('clientName', e.target.value)}
            error={errors.clientName}
          />
          <Field
            label="Phone"
            value={values.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            error={errors.phone}
          />
          <Field
            label="Location"
            value={values.location}
            onChange={(e) => onChange('location', e.target.value)}
            error={errors.location}
          />
          <Field
            label="Company Name"
            className="sm:col-span-2"
            value={values.companyName}
            onChange={(e) => onChange('companyName', e.target.value)}
            error={errors.companyName}
          />
          <ExtraFieldInputs names={extraFieldNames} values={values.extraFields} onChange={onChangeExtra} />
        </div>

        <div className="flex justify-end gap-3 max-sm:*:flex-1">
          <Button variant="outline" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" loading={submitting}>
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default ClientFormModal
