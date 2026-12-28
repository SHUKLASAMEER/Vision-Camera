import Card from '@/shared/components/Card'
import { toExtraDetails } from '@/shared/utils/extraFields'
import DropdownMenu from '@/shared/components/DropdownMenu'

function ClientCard({ client, onEdit, onAssignDevices, onDelete, onViewDevice, onViewAllDevices }) {
  return (
    <Card className="px-5 py-4">
      <div className="flex items-start justify-between">
        <dl className="space-y-1.5 text-sm">
          <div className="flex gap-2">
            <dt className="text-gray-500">Assign To</dt>
            <dd className="font-medium text-gray-900">{client.assignTo}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-gray-500">Client Name</dt>
            <dd className="font-medium text-gray-900">{client.clientName}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-gray-500">Phone no</dt>
            <dd className="font-medium text-gray-900">{client.phone}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-gray-500">Location</dt>
            <dd className="font-medium text-gray-900">{client.location}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-gray-500">Company name</dt>
            <dd className="font-medium text-gray-900">{client.companyName}</dd>
          </div>
          {toExtraDetails(client)
            .filter(({ value }) => value)
            .map(({ label, value }) => (
              <div key={label} className="flex gap-2">
                <dt className="text-gray-500">{label}</dt>
                <dd className="font-medium text-gray-900">{value}</dd>
              </div>
            ))}
        </dl>
        <DropdownMenu
          items={[
            { label: 'Edit', onClick: () => onEdit(client) },
            { label: 'View All Devices', onClick: () => onViewAllDevices(client) },
            { label: 'Assign Devices', onClick: () => onAssignDevices(client) },
            { label: 'Delete', onClick: () => onDelete(client), danger: true },
          ]}
        />
      </div>

      <div className="mt-3 border-t border-gray-100 pt-3 text-sm">
        <span className="text-gray-500">Device Installed </span>
        {!client.assignedDevices?.length ? (
          <span className="font-medium text-gray-900">No devices assigned yet.</span>
        ) : (
          client.assignedDevices.map((device, index) => (
            <span key={`${device.deviceName}-${index}`}>
              <button
                type="button"
                onClick={() => onViewDevice(client, device)}
                className="font-medium text-orange-600 hover:underline"
              >
                {device.deviceName} ({device.qty})
              </button>
              {index < client.assignedDevices.length - 1 && (
                <span className="text-gray-400">, </span>
              )}
            </span>
          ))
        )}
      </div>
    </Card>
  )
}

export default ClientCard
