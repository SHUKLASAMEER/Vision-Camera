import { MapPin, Phone, UserRound } from 'lucide-react'
import ContactLink from '@/shared/components/ContactLink'
import DropdownMenu from '@/shared/components/DropdownMenu'
import InitialsAvatar from '@/shared/components/InitialsAvatar'
import { toExtraDetails } from '@/shared/utils/extraFields'

function ContactRow({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon size={16} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
      <dt className="sr-only">{label}</dt>
      <dd className="min-w-0 break-words text-gray-800">{children}</dd>
    </div>
  )
}

function DeviceChips({ devices, onView }) {
  if (!devices?.length) return <p className="mt-2 text-sm text-gray-500">No devices assigned yet.</p>
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {devices.map((device, index) => (
        <button
          key={`${device.deviceName}-${index}`}
          type="button"
          onClick={() => onView(device)}
          className="inline-flex min-h-10 max-w-full items-center gap-2 rounded-lg border border-orange-200 bg-orange-50 py-1 pr-1.5 pl-3 text-left text-sm font-medium text-orange-900 transition-colors hover:border-orange-400 hover:bg-orange-100 sm:min-h-8"
        >
          <span className="min-w-0 break-words">{device.deviceName}</span>
          <span className="rounded-md bg-white px-2 py-0.5 text-xs font-bold tabular-nums">{device.qty}</span>
        </button>
      ))}
    </div>
  )
}

function ClientCard({ client, onEdit, onAssignDevices, onDelete, onViewDevice, onViewAllDevices }) {
  const extraDetails = toExtraDetails(client).filter(({ value }) => value)

  return (
    <li className="flex flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-panel transition-colors hover:border-brand-200 sm:p-5">
      <div className="flex items-start gap-3">
        <InitialsAvatar name={client.companyName} className="size-12 rounded-xl text-base" />
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-bold break-words text-gray-900">{client.companyName}</h2>
          <p className="text-sm break-words text-gray-600">{client.clientName}</p>
        </div>
        <div className="-mt-1 -mr-2 shrink-0">
          <DropdownMenu
            items={[
              { label: 'Edit', onClick: () => onEdit(client) },
              { label: 'View All Devices', onClick: () => onViewAllDevices(client) },
              { label: 'Assign Devices', onClick: () => onAssignDevices(client) },
              { label: 'Delete', onClick: () => onDelete(client), danger: true },
            ]}
          />
        </div>
      </div>

      <dl className="mt-4 grid gap-2.5 text-sm sm:grid-cols-2">
        <ContactRow icon={Phone} label="Phone">
          <ContactLink type="phone" value={client.phone} />
        </ContactRow>
        <ContactRow icon={UserRound} label="Assigned to">
          <span className="text-gray-500">Assigned to</span> {client.assignTo}
        </ContactRow>
        <div className="sm:col-span-2">
          <ContactRow icon={MapPin} label="Location">
            {client.location}
          </ContactRow>
        </div>
        {extraDetails.map(({ label, value }) => (
          <div key={label} className="flex min-w-0 gap-2">
            <dt className="shrink-0 text-gray-500">{label}</dt>
            <dd className="min-w-0 font-medium break-words text-gray-900">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 border-t border-gray-100 pt-3">
        <h3 className="text-xs font-semibold text-gray-600">Devices installed</h3>
        <DeviceChips devices={client.assignedDevices} onView={(device) => onViewDevice(client, device)} />
      </div>
    </li>
  )
}

export default ClientCard
