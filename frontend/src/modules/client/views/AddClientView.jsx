import { Plus, X } from 'lucide-react'
import PageHeader from '@/shared/components/PageHeader'
import Button from '@/shared/components/Button'
import Field from '@/shared/components/Field'
import SearchableSelect from '@/shared/components/SearchableSelect'
import Card from '@/shared/components/Card'
import ImportModal from '@/shared/components/ImportModal'
import ImportExportButtons from '@/shared/components/ImportExportButtons'
import { useAddClientPresenter } from '@/modules/client/presenters/useAddClientPresenter'

const FORM_ID = 'add-client-form'

function AddClientView() {
  const {
    fileActions,
    importModalProps,
    values,
    errors,
    devices,
    deviceErrors,
    submitting,
    employeeOptions,
    getDeviceOptions,
    setField,
    setDeviceField,
    selectDevice,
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
          <>
            <ImportExportButtons {...fileActions} />
            <Button className="max-sm:flex-[2]" type="submit" form={FORM_ID} loading={submitting}>
              <Plus size={16} />
              Add Client
            </Button>
          </>
        }
      />

      <form id={FORM_ID} onSubmit={handleSubmit} noValidate>
        <div className="mt-4 grid gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-panel sm:mt-5 sm:grid-cols-2 sm:gap-5 sm:p-6">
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
            <label htmlFor="client-phone" className="mb-1.5 block text-xs font-medium text-gray-600">
              Client Phone no
            </label>
            <div
              className={`flex items-center rounded-lg border focus-within:border-brand-600 focus-within:ring-3 focus-within:ring-brand-600/15 ${
                errors.phone ? 'border-red-400' : 'border-gray-300'
              }`}
            >
              <span className="border-r border-gray-200 px-3 py-2.5 text-sm text-gray-700">
                +91
              </span>
              <input
                id="client-phone"
                type="tel"
                value={values.phone}
                onChange={(e) => setField('phone', e.target.value)}
                className="w-full min-w-0 bg-transparent px-3 py-2.5 text-base text-gray-800 focus:outline-none sm:text-sm"
              />
            </div>
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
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
            className="sm:col-span-2"
          />
        </div>

        <div className="mt-4 sm:mt-5">
          <h2 className="mb-2 text-base font-bold text-gray-900">Device Own</h2>
          <Card className="space-y-3 p-4 shadow-panel sm:p-6">
            {devices.map((device, index) => {
              const options = getDeviceOptions(index)
              return (
                <div key={index} className="flex items-start gap-2 sm:gap-3">
                  <SearchableSelect
                    className="min-w-0 flex-1"
                    placeholder={options.length === 0 ? 'No in-stock devices available' : 'Select device'}
                    emptyMessage="No in-stock devices available"
                    options={options}
                    value={device.inStockItemId}
                    onChange={(value) => selectDevice(index, value)}
                    error={deviceErrors[index]?.inStockItemId}
                    disabled={options.length === 0}
                  />
                  <div className="w-20 sm:w-28">
                    <input
                      type="number"
                      min="1"
                      placeholder="Qty"
                      value={device.qty}
                      onChange={(e) => setDeviceField(index, 'qty', e.target.value)}
                      className={`w-full rounded-lg border bg-white px-3 py-2.5 text-base text-gray-800 placeholder:text-gray-400 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 focus:outline-none sm:text-sm ${
                        deviceErrors[index]?.qty ? 'border-red-400' : 'border-gray-300'
                      }`}
                    />
                    {deviceErrors[index]?.qty && (
                      <p className="mt-1 text-xs text-red-600">{deviceErrors[index].qty}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeDeviceRow(index)}
                    className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600"
                    aria-label="Remove device"
                  >
                    <X size={16} />
                  </button>
                </div>
              )
            })}
            {errors.devices && <p className="text-xs text-red-600">{errors.devices}</p>}
            <button
              type="button"
              onClick={addDeviceRow}
              className="min-h-11 text-sm font-semibold text-orange-700 hover:underline"
            >
              + Add another device
            </button>
          </Card>
        </div>
      </form>

      <ImportModal {...importModalProps} />
    </div>
  )
}

export default AddClientView
