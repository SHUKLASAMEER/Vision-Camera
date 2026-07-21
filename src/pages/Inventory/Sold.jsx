import { Plus, MoreVertical } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'
import Button from '@/components/common/Button'
import Field from '@/components/common/Field'
import Table from '@/components/common/Table'

const COLUMNS = [
  { key: 'terminalId', label: 'Terminal ID' },
  { key: 'productName', label: 'Product Name' },
  { key: 'supplierName', label: 'Supplier Name' },
  { key: 'purchaseName', label: 'Purchase Name' },
  { key: 'warrantEnd', label: 'Warrant End' },
  { key: 'clientName', label: 'Client Name' },
  { key: 'sellerName', label: 'Seller Name' },
  {
    key: 'partCode',
    label: 'Part Code (automatic)',
    render: (row) => <span className="text-gray-400">{row.partCode}</span>,
  },
  { key: 'location', label: 'Location' },
  { key: 'software', label: 'Software' },
  { key: 'connection', label: 'Connection' },
  { key: 'version', label: 'Version' },
  {
    key: 'condition',
    label: 'Device Condition',
    render: (row) => (
      <span className={row.condition === 'Good' ? 'text-emerald-600' : 'text-red-500'}>
        {row.condition}
      </span>
    ),
  },
  {
    key: 'newVersion',
    label: 'New Version',
    render: () => (
      <span className="whitespace-nowrap rounded-lg border border-gray-300 px-3 py-1.5 text-xs text-gray-600">
        New Version Updates 0.5
      </span>
    ),
  },
  {
    key: 'action',
    label: '',
    render: () => (
      <button type="button" className="text-gray-400 hover:text-gray-600">
        <MoreVertical size={16} />
      </button>
    ),
  },
]

const ROWS = [
  { terminalId: '56820156355', productName: 'Vision Camera', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 5, connection: 'V0.1', version: 'V0.1', condition: 'Good' },
  { terminalId: '56820156355', productName: 'Vision Camera Sensor', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 100, connection: 'V1.5', version: 'V1.5', condition: 'Good' },
  { terminalId: '56820156355', productName: '7-36mm Lens', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 2, connection: 'V1.5', version: 'V1.5', condition: 'Good' },
  { terminalId: 'N.A.', productName: '13.3 Inch Touch Display', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 1, connection: 'V1.5', version: 'V1.5', condition: 'Not Good' },
  { terminalId: 'N.A.', productName: 'IR Light Souce', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 2, connection: 'V1.5', version: 'V1.5', condition: 'Not Good' },
  { terminalId: 'N.A.', productName: 'I/O Controller', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 8, connection: 'V1.5', version: 'V1.5', condition: 'Good' },
  { terminalId: 'N.A.', productName: '13.3 Inch Touch Display', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 1, connection: 'V1.5', version: 'V1.5', condition: 'Good' },
  { terminalId: 'N.A.', productName: 'IR Light Souce', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 2, connection: 'V1.5', version: 'V1.5', condition: 'Not Good' },
  { terminalId: 'N.A.', productName: 'I/O Controller', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 8, connection: 'V1.5', version: 'V1.5', condition: 'Not Good' },
]

function Sold() {
  return (
    <div>
      <PageHeader
        title="Sold"
        subtitle="Optimize inventory levels to reduce costs and improve service."
        action={
          <Button>
            <Plus size={16} />
            Add New
          </Button>
        }
      />

      <div className="mt-6 grid grid-cols-4 gap-4">
        <Field label="Part Name" type="select" placeholder="Part Name" options={ROWS.map((r) => r.productName)} />
        <Field label="Part Code" type="select" placeholder="Part Code" options={['MP001203']} />
        <Field label="Supplier Name" placeholder="Supplier Name" />
        <Field label="Purchase Date" placeholder="Purchase Date" />
      </div>

      <div className="mt-6">
        <Table columns={COLUMNS} data={ROWS} />
      </div>
    </div>
  )
}

export default Sold
