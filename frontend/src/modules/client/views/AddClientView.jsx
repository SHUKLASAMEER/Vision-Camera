import { Plus, X } from 'lucide-react'
import PageHeader from '@/shared/components/PageHeader'
import Button from '@/shared/components/Button'
import Field from '@/shared/components/Field'
import SearchableSelect from '@/shared/components/SearchableSelect'
import Card from '@/shared/components/Card'
import { useAddClientPresenter } from '@/modules/client/presenters/useAddClientPresenter'

const FORM_ID = 'add-client-form'

function AddClientView() {
  const {
    values,
    errors,
    devices,
    submitting,
    employeeOptions,
    setField,
    setDeviceField,
    addDeviceRow,
    removeDeviceRow,
    handleSubmit,
  } = useAddClientPresenter()

  return (
    <div>
      <PageHeader
        title="Add Client"
        subtitle="Quickly add and organize new client profiles with key details."
        action={
          <Button type="submit" form={FORM_ID} loading={submitting}>
            <Plus size={16} />
            Add Client
          </Button>
        }
      />

      <form id={FORM_ID} onSubmit={handleSubmit} noValidate>
        <div className="mt-6 grid grid-cols-2 gap-6">
          <SearchableSelect
            label="Assign"
            placeholder={employeeOptions.length === 0 ? 'No Employees Available' : 'Assign Employee'}
            options={employeeOptions}
            value={values.assignTo}
            onChange={(value) => setField('assignTo', value)}
            error={errors.assignTo}
            disabled={employeeOptions.length === 0}
          />
          <Field
            label="Client Name"
            value={values.clientName}
            onChange={(e) => setField('clientName', e.target.value)}
            error={errors.clientName}
          />

          <div>
            <label className="mb-1.5 block text-xs font-medium italic text-gray-500">
              Client Phone no
            </label>
            <div
              className={`flex items-center rounded-lg border ${
                errors.phone ? 'border-red-400' : 'border-gray-200'
              }`}
            >
              <span className="border-r border-gray-200 px-3 py-2.5 text-sm text-gray-700">
                +91
              </span>
              <input
                type="text"
                value={values.phone}
                onChange={(e) => setField('phone', e.target.value)}
                className="w-full bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:outline-none"
              />
            </div>
            {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
          </div>
          <Field
            label="Client Location"
            value={values.location}
            onChange={(e) => setField('location', e.target.value)}
            error={errors.location}
          />

          <Field
            label="Company Name"
            value={values.companyName}
            onChange={(e) => setField('companyName', e.target.value)}
            error={errors.companyName}
            className="col-span-2"
          />
        </div>

        <div className="mt-6">
          <h2 className="mb-2 text-base font-bold text-gray-900">Device Own</h2>
          <Card className="space-y-3 px-4 py-4">
            {devices.map((device, index) => (
              <div key={index} className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Device name"
                  value={device.deviceName}
                  onChange={(e) => setDeviceField(index, 'deviceName', e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
                />
                <input
                  type="number"
                  min="1"
                  placeholder="Qty"
                  value={device.qty}
                  onChange={(e) => setDeviceField(index, 'qty', e.target.value)}
                  className="w-24 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => removeDeviceRow(index)}
                  className="text-gray-400 hover:text-red-500"
                  aria-label="Remove device"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addDeviceRow}
              className="text-sm font-medium text-orange-500"
            >
              + Add another device
            </button>
          </Card>
        </div>

        <div className="mt-6 flex justify-end">
          <Button type="submit" loading={submitting}>
            Assign send
          </Button>
        </div>
      </form>
    </div>
  )
}

export default AddClientView
