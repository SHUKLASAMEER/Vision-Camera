import Modal from '@/shared/components/Modal'
import Field from '@/shared/components/Field'
import Button from '@/shared/components/Button'
import { INVENTORY_STATUS_OPTIONS } from '@/modules/inventory/models/inventory.model'

function InventoryFormModal({
  open,
  isEditing,
  values,
  errors,
  submitting,
  extraFieldNames,
  onChange,
  onChangeExtra,
  onSubmit,
  onClose,
}) {
  return (
    <Modal open={open} title={isEditing ? 'Edit In-Stock Item' : 'Add In-Stock Item'} onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-2 gap-4">
          <Field
            label="Terminal ID"
            value={values.terminalId}
            onChange={(e) => onChange('terminalId', e.target.value)}
          />
          <Field
            label="Part Name"
            value={values.partName}
            onChange={(e) => onChange('partName', e.target.value)}
            error={errors.partName}
          />
          <Field
            label="Part Code"
            value={values.partCode}
            onChange={(e) => onChange('partCode', e.target.value)}
            error={errors.partCode}
          />
          <Field
            label="Supplier"
            value={values.supplierName}
            onChange={(e) => onChange('supplierName', e.target.value)}
            error={errors.supplierName}
          />
          <Field
            label="Quantity"
            type="number"
            min="0"
            value={values.qty}
            onChange={(e) => onChange('qty', e.target.value)}
            error={errors.qty}
          />
          <Field
            label="Purchase Date"
            value={values.purchaseDate}
            onChange={(e) => onChange('purchaseDate', e.target.value)}
          />
          <Field
            label="Warranty End"
            value={values.warrantyEnd}
            onChange={(e) => onChange('warrantyEnd', e.target.value)}
          />
          <Field
            label="Status"
            type="select"
            placeholder="Status"
            options={INVENTORY_STATUS_OPTIONS}
            value={values.status}
            onChange={(e) => onChange('status', e.target.value)}
          />
          <Field
            label="Location"
            value={values.location}
            onChange={(e) => onChange('location', e.target.value)}
          />
          <Field
            label="Notes"
            className="col-span-2"
            value={values.notes}
            onChange={(e) => onChange('notes', e.target.value)}
          />
          {extraFieldNames.map((name) => (
            <Field
              key={name}
              label={name}
              value={values.extraFields[name] ?? ''}
              onChange={(e) => onChangeExtra(name, e.target.value)}
            />
          ))}
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" loading={submitting}>
            {isEditing ? 'Save Changes' : 'Add Item'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default InventoryFormModal
