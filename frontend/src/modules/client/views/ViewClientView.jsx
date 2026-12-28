import FilterPanel from '@/shared/components/FilterPanel'
import StateMessage from '@/shared/components/StateMessage'
import PageHeader from '@/shared/components/PageHeader'
import Field from '@/shared/components/Field'
import SearchableSelect from '@/shared/components/SearchableSelect'
import ConfirmDialog from '@/shared/components/ConfirmDialog'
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
    stats,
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
        stats={stats}
        action={<ImportExportButtons {...fileActions} />}
      />

      <FilterPanel values={Object.values(filters)} className="lg:grid-cols-3">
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
      </FilterPanel>

      <div className="mt-4 sm:mt-5">
        {loading ? (
          <StateMessage loading title="Loading clients…" />
        ) : clients.length === 0 ? (
          <StateMessage title="No clients found" hint="Try clearing a filter, or add a client." />
        ) : (
          <ul className="grid gap-4 xl:grid-cols-2">
          {clients.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              onEdit={onEdit}
              onAssignDevices={onAssignDevices}
              onDelete={onDelete}
              onViewDevice={onViewDevice}
              onViewAllDevices={onViewAllDevices}
            />
          ))}
          </ul>
        )}
      </div>

      <ClientFormModal {...editForm} />
      <AssignDevicesModal {...devicesForm} />
      <DeviceDetailsModal {...deviceDetailsModal} />
      <AllDevicesModal {...allDevicesModal} />
      <ConfirmDialog {...confirmDialogProps} confirmLabel="Delete" />
    </div>
  )
}

export default ViewClientView
