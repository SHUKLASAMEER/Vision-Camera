import { Plus } from 'lucide-react'
import FilterPanel from '@/shared/components/FilterPanel'
import StateMessage from '@/shared/components/StateMessage'
import PageHeader from '@/shared/components/PageHeader'
import Button from '@/shared/components/Button'
import Field from '@/shared/components/Field'
import SearchableSelect from '@/shared/components/SearchableSelect'
import Table from '@/shared/components/Table'
import ConfirmDialog from '@/shared/components/ConfirmDialog'
import DetailsModal from '@/shared/components/DetailsModal'
import ImportModal from '@/shared/components/ImportModal'
import ImportExportButtons from '@/shared/components/ImportExportButtons'
import SoldFormModal from '@/modules/inventory/views/components/SoldFormModal'
import SellFromStockModal from '@/modules/inventory/views/components/SellFromStockModal'
import { useSoldPresenter } from '@/modules/inventory/presenters/useSoldPresenter'

function SoldView() {
  const {
    rows,
    stats,
    onView,
    columns,
    loading,
    filters,
    productNameOptions,
    partCodeOptions,
    conditionOptions,
    sort,
    onFilterChange,
    onSort,
    onAddNew,
    fileActions,
    importModalProps,
    confirmDialogProps,
    detailsModalProps,
    clientDetailsModalProps,
    form,
    addForm,
  } = useSoldPresenter()

  return (
    <div>
      <PageHeader
        title="Sold"
        subtitle="Optimize inventory levels to reduce costs and improve service."
        stats={stats}
        action={
          <>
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
          options={productNameOptions}
          value={filters.productName ?? ''}
          onChange={(value) => onFilterChange('productName', value)}
        />
        <SearchableSelect
          label="Part Code"
          placeholder="Part Code"
          options={partCodeOptions}
          value={filters.partCode}
          onChange={(value) => onFilterChange('partCode', value)}
        />
        <Field
          label="Client Name"
          placeholder="Client Name"
          value={filters.clientName}
          onChange={(e) => onFilterChange('clientName', e.target.value)}
        />
        <Field
          label="Device Condition"
          type="select"
          placeholder="Condition"
          options={conditionOptions}
          value={filters.condition}
          onChange={(e) => onFilterChange('condition', e.target.value)}
        />
      </FilterPanel>

      <div className="mt-4 sm:mt-5">
        {loading ? (
          <StateMessage loading title="Loading sold inventory…" />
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

      <ImportModal {...importModalProps} />
      <SellFromStockModal {...addForm} />
      <SoldFormModal {...form} />
      <DetailsModal {...detailsModalProps} />
      <DetailsModal {...clientDetailsModalProps} />
      <ConfirmDialog {...confirmDialogProps} confirmLabel="Delete" />
    </div>
  )
}

export default SoldView
