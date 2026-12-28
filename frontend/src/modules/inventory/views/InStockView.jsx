import { FileUp, Plus, QrCode, ScanLine } from 'lucide-react'
import PageHeader from '@/shared/components/PageHeader'
import Button from '@/shared/components/Button'
import Field from '@/shared/components/Field'
import SearchableSelect from '@/shared/components/SearchableSelect'
import Table from '@/shared/components/Table'
import ConfirmDialog from '@/shared/components/ConfirmDialog'
import DetailsModal from '@/shared/components/DetailsModal'
import InventoryFormModal from '@/modules/inventory/views/components/InventoryFormModal'
import SellModal from '@/modules/inventory/views/components/SellModal'
import ImportModal from '@/modules/inventory/views/components/ImportModal'
import QrLabelModal from '@/modules/inventory/views/components/QrLabelModal'
import QrScanModal from '@/modules/inventory/views/components/QrScanModal'
import { useInStockPresenter } from '@/modules/inventory/presenters/useInStockPresenter'

function InStockView() {
  const {
    rows,
    columns,
    loading,
    filters,
    partNameOptions,
    partCodeOptions,
    sort,
    onFilterChange,
    onSort,
    onAddNew,
    onImport,
    importModalProps,
    onScanQr,
    onCreateLabels,
    qrScanModalProps,
    qrLabelModalProps,
    confirmDialogProps,
    detailsModalProps,
    form,
    sellForm,
  } = useInStockPresenter()

  return (
    <div>
      <PageHeader
        title="Instock"
        subtitle="Smart stock management to optimize inventory and cut costs."
        action={
          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="outline" onClick={onCreateLabels}>
              <QrCode size={16} />
              Create QR Labels
            </Button>
            <Button variant="outline" onClick={onScanQr}>
              <ScanLine size={16} />
              Scan QR
            </Button>
            <Button variant="outline" onClick={onImport}>
              <FileUp size={16} />
              Import
            </Button>
            <Button onClick={onAddNew}>
              <Plus size={16} />
              Add New
            </Button>
          </div>
        }
      />

      <div className="mt-6 grid grid-cols-4 gap-4">
        <SearchableSelect
          label="Part Name"
          placeholder="Part Name"
          options={partNameOptions}
          value={filters.partName}
          onChange={(value) => onFilterChange('partName', value)}
        />
        <SearchableSelect
          label="Part Code"
          placeholder="Part Code"
          options={partCodeOptions}
          value={filters.partCode}
          onChange={(value) => onFilterChange('partCode', value)}
        />
        <Field
          label="Supplier Name"
          placeholder="Supplier Name"
          value={filters.supplierName}
          onChange={(e) => onFilterChange('supplierName', e.target.value)}
        />
        <Field
          label="Purchase Date"
          placeholder="Purchase Date"
          value={filters.purchaseDate}
          onChange={(e) => onFilterChange('purchaseDate', e.target.value)}
        />
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="rounded-xl border border-gray-200 py-16 text-center text-sm text-gray-400">
            Loading in-stock inventory…
          </div>
        ) : (
          <Table
            columns={columns}
            data={rows}
            sortBy={sort.sortBy}
            sortDir={sort.sortDir}
            onSort={onSort}
          />
        )}
      </div>

      <InventoryFormModal {...form} />
      <ImportModal {...importModalProps} />
      <QrScanModal {...qrScanModalProps} />
      <QrLabelModal {...qrLabelModalProps} />
      <SellModal {...sellForm} />
      <DetailsModal {...detailsModalProps} />
      <ConfirmDialog {...confirmDialogProps} confirmLabel="Delete" />
    </div>
  )
}

export default InStockView
