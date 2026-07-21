import PageHeader from '@/components/common/PageHeader'
import Field from '@/components/common/Field'
import ClientCard from '@/pages/Client/components/ClientCard'

const CLIENT = {
  assignTo: 'Vivek',
  clientName: 'Gurunath',
  phone: '+91 91235-06899',
  location: 'B,21 Makarba Ahmedabad, Gujart',
  companyName: 'Mould Machinery pvt ltd',
  devicesInstalled:
    'Vision Camera Sensor - 5, Magnetic Stand - 2, Cable - Ethernate Cable -2, and Cable - RS-23 port - 5',
}

const CLIENTS = [CLIENT, CLIENT, CLIENT]

function ViewClient() {
  return (
    <div>
      <PageHeader
        title="View Client"
        subtitle="Monitor, track, and manage inventory in real time."
      />

      <div className="mt-6 grid grid-cols-3 gap-4">
        <Field label="Company Name" placeholder="Company Name" />
        <Field label="Client Name" type="select" placeholder="Client Name" options={['Gurunath']} />
        <Field label="Location" type="select" placeholder="Location" options={['B,21 Makarba Ahmedabad, Gujart']} />
      </div>

      <div className="mt-6 space-y-4">
        {CLIENTS.map((client, index) => (
          <ClientCard key={index} client={client} />
        ))}
      </div>
    </div>
  )
}

export default ViewClient
