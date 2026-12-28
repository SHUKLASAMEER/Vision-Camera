import Modal from '@/shared/components/Modal'
import Field from '@/shared/components/Field'
import ExtraFieldInputs from '@/shared/components/ExtraFieldInputs'
import Button from '@/shared/components/Button'
import { CONDITION_OPTIONS } from '@/modules/inventory/models/inventory.model'

function SoldFormModal({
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
    <Modal
      open={open}
      title={isEditing ? 'Edit Sold Record' : 'Add Sold Record'}
      onClose={onClose}
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Product Name"
            value={values.productName}
            onChange={(e) => onChange('productName', e.target.value)}
            error={errors.productName}
          />
          <Field
            label="Part Code"
            value={values.partCode}
            onChange={(e) => onChange('partCode', e.target.value)}
          />
          <Field
            label="Supplier"
            value={values.supplierName}
            onChange={(e) => onChange('supplierName', e.target.value)}
          />
          <Field
            label="Client Name"
            value={values.clientName}
            onChange={(e) => onChange('clientName', e.target.value)}
            error={errors.clientName}
          />
          <Field
            label="Seller Name"
            value={values.sellerName}
            onChange={(e) => onChange('sellerName', e.target.value)}
            error={errors.sellerName}
          />
          <Field
            label="Quantity"
            type="number"
            min="1"
            value={values.qty}
            onChange={(e) => onChange('qty', e.target.value)}
          />
          <Field
            label="Location"
            value={values.location}
            onChange={(e) => onChange('location', e.target.value)}
          />
          <Field
            label="Warrant End"
            value={values.warrantEnd}
            onChange={(e) => onChange('warrantEnd', e.target.value)}
          />
          <Field
            label="Software Version"
            value={values.software}
            onChange={(e) => onChange('software', e.target.value)}
          />
          <Field
            label="Firmware Version"
            value={values.firmwareVersion}
            onChange={(e) => onChange('firmwareVersion', e.target.value)}
          />
          <Field
            label="Device Condition"
            type="select"
            placeholder="Condition"
            options={CONDITION_OPTIONS}
            value={values.condition}
            onChange={(e) => onChange('condition', e.target.value)}
          />
          <Field
            label="Sale Date"
            type="date"
            value={values.saleDate}
            onChange={(e) => onChange('saleDate', e.target.value)}
          />
          <Field
            label="Remarks"
            className="sm:col-span-2"
            value={values.remarks}
            onChange={(e) => onChange('remarks', e.target.value)}
          />
          <ExtraFieldInputs names={extraFieldNames} values={values.extraFields} onChange={onChangeExtra} />
        </div>

        <div className="flex justify-end gap-3 max-sm:*:flex-1">
          <Button variant="outline" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" loading={submitting}>
            {isEditing ? 'Save Changes' : 'Add Record'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default SoldFormModal
