import { Plus, QrCode, ScanLine } from 'lucide-react'
import FilterPanel from '@/shared/components/FilterPanel'
import StateMessage from '@/shared/components/StateMessage'
import PageHeader from '@/shared/components/PageHeader'
import Button from '@/shared/components/Button'
import Field from '@/shared/components/Field'
import SearchableSelect from '@/shared/components/SearchableSelect'
import Table from '@/shared/components/Table'
import ConfirmDialog from '@/shared/components/ConfirmDialog'
import DetailsModal from '@/shared/components/DetailsModal'
import InventoryFormModal from '@/modules/inventory/views/components/InventoryFormModal'
import SellModal from '@/modules/inventory/views/components/SellModal'
import ImportModal from '@/shared/components/ImportModal'
import ImportExportButtons from '@/shared/components/ImportExportButtons'
import QrLabelModal from '@/modules/inventory/views/components/QrLabelModal'
import QrScanModal from '@/modules/inventory/views/components/QrScanModal'
import { useInStockPresenter } from '@/modules/inventory/presenters/useInStockPresenter'

function InStockView() {
  const {
    rows,
    stats,
    onView,
    columns,
    loading,
    filters,
    partNameOptions,
    partCodeOptions,
    sort,
    onFilterChange,
    onSort,
    onAddNew,
    fileActions,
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
        stats={stats}
        action={
          <>
            <Button variant="header" onClick={onCreateLabels}>
              <QrCode size={16} />
              <span>
                <span className="max-sm:sr-only">Create </span>QR Labels
              </span>
            </Button>
            <Button variant="header" onClick={onScanQr}>
              <ScanLine size={16} />
              Scan QR
            </Button>
            <ImportExportButtons {...fileActions} />
            <Button className="max-sm:w-full" onClick={onAddNew}>
              <Plus size={16} />
              Add New
            </Button>
          </>
        }
      />

      <FilterPanel values={Object.values(filters)} className="lg:grid-cols-4">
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
      </FilterPanel>

      <div className="mt-4 sm:mt-5">
        {loading ? (
          <StateMessage loading title="Loading in-stock inventory…" />
        ) : (
          <Table
            columns={columns}
            onView={onView}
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
