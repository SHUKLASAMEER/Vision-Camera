import Modal from '@/shared/components/Modal'
import Field from '@/shared/components/Field'
import Button from '@/shared/components/Button'
import { CONDITION_OPTIONS } from '@/modules/inventory/models/inventory.model'

function SellFromStockModal({
  open,
  inStockOptions,
  selectedId,
  selectedItem,
  values,
  errors,
  submitting,
  onSelectTerminal,
  onChange,
  onSubmit,
  onClose,
}) {
  return (
    <Modal open={open} title="Sell From In-Stock Inventory" onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <Field
          label="Terminal ID"
          type="select"
          placeholder="Select a Terminal ID"
          value={selectedId}
          onChange={(e) => onSelectTerminal(e.target.value)}
          error={errors.terminalId}
          options={inStockOptions.map((item) => ({
            value: item.id,
            label: `${item.terminalId} — ${item.partName} (Qty: ${item.qty})`,
          }))}
        />
        {selectedId && !selectedItem && (
          <p className="text-xs text-red-500">
            That in-stock item is no longer available. Choose another Terminal ID.
          </p>
        )}

        {selectedItem && (
          <div className="grid grid-cols-2 gap-3 rounded-lg bg-gray-50 px-4 py-3 text-sm text-gray-700">
            <p>
              <span className="text-gray-500">Part Name: </span>
              {selectedItem.partName}
            </p>
            <p>
              <span className="text-gray-500">Part Code: </span>
              {selectedItem.partCode}
            </p>
            <p>
              <span className="text-gray-500">Supplier: </span>
              {selectedItem.supplierName}
            </p>
            <p>
              <span className="text-gray-500">Warranty End: </span>
              {selectedItem.warrantyEnd}
            </p>
            <p>
              <span className="text-gray-500">Available Qty: </span>
              {selectedItem.qty}
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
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
            max={selectedItem?.qty ?? 1}
            value={values.qty}
            onChange={(e) => onChange('qty', e.target.value)}
            error={errors.qty}
          />
          <Field
            label="Sale Date"
            type="date"
            value={values.saleDate}
            onChange={(e) => onChange('saleDate', e.target.value)}
          />
          <Field
            label="Software Version"
            value={values.softwareVersion}
            onChange={(e) => onChange('softwareVersion', e.target.value)}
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
            label="Remarks"
            value={values.remarks}
            onChange={(e) => onChange('remarks', e.target.value)}
          />
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" loading={submitting}>
            Mark Sold
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default SellFromStockModal
