import { Plus, MoreVertical } from 'lucide-react'
import PageHeader from '@/components/common/PageHeader'
import Button from '@/components/common/Button'
import Field from '@/components/common/Field'
import Table from '@/components/common/Table'

const COLUMNS = [
  { key: 'terminalId', label: 'Terminal ID' },
  { key: 'partName', label: 'Part Name' },
  { key: 'partCode', label: 'Part Code' },
  { key: 'supplierName', label: 'Supplier Name' },
  { key: 'qty', label: 'QTY' },
  { key: 'purchaseDate', label: 'Purchase Date' },
  { key: 'warrantyEnd', label: 'Warranty End' },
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
  { terminalId: '56820156355', partName: 'Vision Camera', partCode: 'MP001203', supplierName: 'Guru', qty: 5, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: '56820156355', partName: 'Vision Camera Sensor', partCode: 'MP001203', supplierName: 'Guru', qty: 100, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: '56820156355', partName: '7-36mm Lens', partCode: 'MP001203', supplierName: 'Guru', qty: 2, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: 'N.A.', partName: '13.3 Inch Touch Display', partCode: 'MP001203', supplierName: 'Guru', qty: 1, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: 'N.A.', partName: 'IR Light Souce', partCode: 'MP001203', supplierName: 'Guru', qty: 2, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: 'N.A.', partName: 'I/O Controller', partCode: 'MP001203', supplierName: 'Guru', qty: 8, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: 'N.A.', partName: '13.3 Inch Touch Display', partCode: 'MP001203', supplierName: 'Guru', qty: 1, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: 'N.A.', partName: 'IR Light Souce', partCode: 'MP001203', supplierName: 'Guru', qty: 2, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: 'N.A.', partName: 'I/O Controller', partCode: 'MP001203', supplierName: 'Guru', qty: 8, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
]

function InStock() {
  return (
    <div>
      <PageHeader
        title="Instock"
        subtitle="Smart stock management to optimize inventory and cut costs."
        action={
          <Button>
            <Plus size={16} />
            Add New
          </Button>
        }
      />

      <div className="mt-6 grid grid-cols-4 gap-4">
        <Field label="Part Name" type="select" placeholder="Part Name" options={ROWS.map((r) => r.partName)} />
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

export default InStock
