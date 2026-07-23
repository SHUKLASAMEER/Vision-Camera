import PageHeader from '@/shared/components/PageHeader'
import Field from '@/shared/components/Field'
import ConfirmDialog from '@/shared/components/ConfirmDialog'
import ClientCard from '@/modules/client/views/components/ClientCard'
import ClientFormModal from '@/modules/client/views/components/ClientFormModal'
import AssignDevicesModal from '@/modules/client/views/components/AssignDevicesModal'
import { useViewClientPresenter } from '@/modules/client/presenters/useViewClientPresenter'

function ViewClientView() {
  const {
    clients,
    loading,
    filters,
    clientNameOptions,
    locationOptions,
    onFilterChange,
    onEdit,
    onDelete,
    onAssignDevices,
    confirmDialogProps,
    editForm,
    devicesForm,
  } = useViewClientPresenter()

  return (
    <div>
      <PageHeader
        title="View Client"
        subtitle="Monitor, track, and manage inventory in real time."
      />

      <div className="mt-6 grid grid-cols-3 gap-4">
        <Field
          label="Company Name"
          placeholder="Company Name"
          value={filters.q}
          onChange={(e) => onFilterChange('q', e.target.value)}
        />
        <Field
          label="Client Name"
          type="select"
          placeholder="Client Name"
          options={clientNameOptions}
          value={filters.clientName}
          onChange={(e) => onFilterChange('clientName', e.target.value)}
        />
        <Field
          label="Location"
          type="select"
          placeholder="Location"
          options={locationOptions}
          value={filters.location}
          onChange={(e) => onFilterChange('location', e.target.value)}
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
            />
          ))
        )}
      </div>

      <ClientFormModal {...editForm} />
      <AssignDevicesModal {...devicesForm} />
      <ConfirmDialog {...confirmDialogProps} confirmLabel="Delete" />
    </div>
  )
}

export default ViewClientView
