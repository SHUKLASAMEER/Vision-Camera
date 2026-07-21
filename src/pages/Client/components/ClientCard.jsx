import Card from '@/components/common/Card'
import Button from '@/components/common/Button'

function ClientCard({ client }) {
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
        </dl>
        <Button>Generate Report</Button>
      </div>

      <div className="mt-3 border-t border-gray-100 pt-3 text-sm">
        <span className="text-gray-500">Device Installed </span>
        <span className="font-medium text-gray-900">{client.devicesInstalled}</span>
      </div>
    </Card>
  )
}

export default ClientCard
