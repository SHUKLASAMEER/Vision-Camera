import { Plus } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'
import Button from '@/components/common/Button'
import Field from '@/components/common/Field'
import Card from '@/components/common/Card'

const DEVICES_OWNED = [
  'Vision Camera Sensor - 5',
  'Magnetic Stand - 2',
  'Cable - Ethernate Cable -2',
  'Cable - RS-23 port -5',
]

function AddClient() {
  return (
    <div>
      <PageHeader
        title="Add Client"
        subtitle="Quickly add and organize new client profiles with key details."
        action={
          <Button>
            <Plus size={16} />
            Add Client
          </Button>
        }
      />

      <div className="mt-6 grid grid-cols-2 gap-6">
        <Field label="Assign" defaultValue="Vivek" />
        <Field label="Client Name" defaultValue="Gurunath" />

        <div>
          <label className="mb-1.5 block text-xs font-medium italic text-gray-500">
            Client Phone no
          </label>
          <div className="flex items-center rounded-lg border border-gray-200">
            <span className="border-r border-gray-200 px-3 py-2.5 text-sm text-gray-700">
              +91
            </span>
            <input
              type="text"
              defaultValue="91235-06899"
              className="w-full bg-transparent px-3 py-2.5 text-sm text-gray-700 focus:outline-none"
            />
          </div>
        </div>
        <Field label="Client Location" defaultValue="B,21 Makarba Ahmedabad, Gujart" />

        <Field
          label="Company Name"
          defaultValue="Mould Machinery pvt ltd"
          className="col-span-2"
        />
      </div>

      <div className="mt-6">
        <h2 className="mb-2 text-base font-bold text-gray-900">Device Own</h2>
        <Card className="px-4 py-4">
          {DEVICES_OWNED.map((device) => (
            <p key={device} className="text-sm text-gray-700">
              {device}
            </p>
          ))}
        </Card>
      </div>

      <div className="mt-6 flex justify-end">
        <Button>Assign send</Button>
      </div>
    </div>
  )
}

export default AddClient
