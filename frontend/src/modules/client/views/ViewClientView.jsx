import PageHeader from '@/shared/components/PageHeader'
import Field from '@/shared/components/Field'
import SearchableSelect from '@/shared/components/SearchableSelect'
import ConfirmDialog from '@/shared/components/ConfirmDialog'
import ImportModal from '@/shared/components/ImportModal'
import ImportExportButtons from '@/shared/components/ImportExportButtons'
import ClientCard from '@/modules/client/views/components/ClientCard'
import ClientFormModal from '@/modules/client/views/components/ClientFormModal'
import AssignDevicesModal from '@/modules/client/views/components/AssignDevicesModal'
import DeviceDetailsModal from '@/modules/client/views/components/DeviceDetailsModal'
import AllDevicesModal from '@/modules/client/views/components/AllDevicesModal'
import { useViewClientPresenter } from '@/modules/client/presenters/useViewClientPresenter'

function ViewClientView() {
  const {
    fileActions,
    importModalProps,
    clients,
    loading,
    filters,
    clientNameOptions,
    locationOptions,
    onFilterChange,
    onEdit,
    onDelete,
    onAssignDevices,
    onViewDevice,
    onViewAllDevices,
    confirmDialogProps,
    editForm,
    devicesForm,
    deviceDetailsModal,
    allDevicesModal,
  } = useViewClientPresenter()

  return (
    <div>
      <PageHeader
        title="View Client"
        subtitle="Monitor, track, and manage inventory in real time."
        action={
          <div className="flex flex-wrap justify-end gap-3">
            <ImportExportButtons {...fileActions} />
          </div>
        }
      />

      <div className="mt-6 grid grid-cols-3 gap-4">
        <Field
          label="Company Name"
          placeholder="Company Name"
          value={filters.q}
          onChange={(e) => onFilterChange('q', e.target.value)}
        />
        <SearchableSelect
          label="Client Name"
          placeholder="Client Name"
          options={clientNameOptions}
          value={filters.clientName}
          onChange={(value) => onFilterChange('clientName', value)}
        />
        <SearchableSelect
          label="Location"
          placeholder="Location"
          options={locationOptions}
          value={filters.location}
          onChange={(value) => onFilterChange('location', value)}
        />
      </div>

      <div className="mt-6 space-y-4">
        {loading ? (
          <div className="rounded-xl border border-gray-200 py-16 text-center text-sm text-gray-400">
            Loading clients…
          </div>
        ) : clients.length === 0 ? (
          <div className="rounded-xl border border-gray-200 py-16 text-center text-sm text-gray-400">
            No clients found.
          </div>
        ) : (
          clients.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              onEdit={onEdit}
              onAssignDevices={onAssignDevices}
              onDelete={onDelete}
              onViewDevice={onViewDevice}
              onViewAllDevices={onViewAllDevices}
            />
          ))
        )}
      </div>

      <ImportModal {...importModalProps} />
      <ClientFormModal {...editForm} />
      <AssignDevicesModal {...devicesForm} />
      <DeviceDetailsModal {...deviceDetailsModal} />
      <AllDevicesModal {...allDevicesModal} />
      <ConfirmDialog {...confirmDialogProps} confirmLabel="Delete" />
    </div>
  )
}

export default ViewClientView
