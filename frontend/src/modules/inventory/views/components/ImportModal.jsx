import { useState } from 'react'
import { FileUp, Loader2, Trash2, X } from 'lucide-react'
import Modal from '@/shared/components/Modal'
import Button from '@/shared/components/Button'
import { toExtraKey } from '@/modules/inventory/models/importRows.model'
import { ACCEPTED_FILES } from '@/modules/inventory/presenters/readInventoryFile'

const COLUMNS = [
  { key: 'partName', label: 'Part Name', width: 'min-w-44' },
  { key: 'partCode', label: 'Part Code', width: 'min-w-28' },
  { key: 'supplierName', label: 'Supplier', width: 'min-w-32' },
  { key: 'qty', label: 'Qty', width: 'min-w-24' },
  { key: 'purchaseDate', label: 'Purchase Date', width: 'min-w-28' },
  { key: 'warrantyEnd', label: 'Warranty End', width: 'min-w-28' },
  { key: 'terminalId', label: 'Terminal ID', width: 'min-w-28', isOptional: true },
  { key: 'location', label: 'Location', width: 'min-w-28', isOptional: true },
  { key: 'notes', label: 'Notes', width: 'min-w-36', isOptional: true },
]

function EditableCell({ label, value, error, onChange }) {
  return (
    <td className="px-1 py-1">
      <input
        aria-label={label}
        aria-invalid={Boolean(error)}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full rounded border px-2 py-1.5 text-gray-700 ${error ? 'border-red-400 bg-red-50' : 'border-transparent hover:border-gray-200'}`}
      />
      {error && <p className="px-2 text-xs text-red-600">{error}</p>}
    </td>
  )
}

function FilePicker({ reading, onFile, onDownloadTemplate }) {
  return (
    <div className="space-y-4">
      <label className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-gray-300 px-4 py-10 text-center focus-within:border-orange-500 hover:border-orange-500">
        {reading ? (
          <Loader2 size={28} className="animate-spin text-orange-500" />
        ) : (
          <FileUp size={28} className="text-orange-500" />
        )}
        <span className="text-sm font-medium text-gray-900">
          {reading ? 'Reading file…' : 'Choose an Excel, CSV or PDF file'}
        </span>
        <span className="text-xs text-gray-500">You can check and correct everything before it is saved.</span>
        <input type="file" accept={ACCEPTED_FILES} className="sr-only" onChange={onFile} disabled={reading} />
      </label>
      <p className="text-sm text-gray-500">
        The file needs column titles: Part Name, Part Code, Supplier and Quantity. Any other column is
        added as a new field.{' '}
        <button
          type="button"
          onClick={onDownloadTemplate}
          className="font-medium text-orange-600 hover:text-orange-700 hover:underline"
        >
          Download a sample file
        </button>
      </p>
    </div>
  )
}

function SupplierFill({ onFill }) {
  const [supplier, setSupplier] = useState('')
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-700">
      <label htmlFor="import-supplier">Supplier for rows without one:</label>
      <input
        id="import-supplier"
        value={supplier}
        onChange={(event) => setSupplier(event.target.value)}
        className="rounded-lg border border-gray-200 px-3 py-1.5"
      />
      <Button variant="outline" className="py-1.5" disabled={!supplier.trim()} onClick={() => onFill(supplier.trim())}>
        Fill
      </Button>
    </div>
  )
}

function PreviewTable({
  rows,
  extraColumns,
  errorsByKey,
  onChangeRow,
  onChangeExtra,
  onRemoveRow,
  onRemoveExtraColumn,
}) {
  const [columns] = useState(() =>
    COLUMNS.filter(({ key, isOptional }) => !isOptional || rows.some((row) => row[key])),
  )
  return (
    <div className="max-h-[45vh] overflow-auto rounded-lg border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="sticky top-0 z-10 bg-gray-50 text-xs text-gray-600">
          <tr>
            {columns.map(({ key, label, width }) => (
              <th key={key} className={`px-2 py-2 font-semibold ${width}`}>
                {label}
              </th>
            ))}
            {extraColumns.map((name) => (
              <th key={toExtraKey(name)} className="min-w-32 px-2 py-2 font-semibold">
                <span className="flex items-center gap-1">
                  {name}
                  <button
                    type="button"
                    onClick={() => onRemoveExtraColumn(name)}
                    className="p-1 text-gray-400 hover:text-red-600"
                    aria-label={`Leave out column ${name}`}
                    title="Leave out this column"
                  >
                    <X size={12} />
                  </button>
                </span>
              </th>
            ))}
            <th aria-label="Remove" />
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.key} className="border-t border-gray-100 align-top">
              {columns.map(({ key, label }) => (
                <EditableCell
                  key={key}
                  label={`${label}, row ${index + 1}`}
                  value={row[key]}
                  error={errorsByKey.get(row.key)?.[key]}
                  onChange={(value) => onChangeRow(row.key, key, value)}
                />
              ))}
              {extraColumns.map((name) => (
                <EditableCell
                  key={toExtraKey(name)}
                  label={`${name}, row ${index + 1}`}
                  value={row.extraFields[name] ?? ''}
                  error={errorsByKey.get(row.key)?.[toExtraKey(name)]}
                  onChange={(value) => onChangeExtra(row.key, name, value)}
                />
              ))}
              <td className="px-1 py-1">
                <button
                  type="button"
                  onClick={() => onRemoveRow(row.key)}
                  className="p-2 text-gray-400 hover:text-red-600"
                  aria-label={`Remove row ${index + 1}`}
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ImportPreview({ fileName, rows, extraColumns, errorsByKey, invalidCount, skipped, submitting, ...actions }) {
  const isMissingSupplier = rows.some((row) => !row.supplierName.trim())
  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-600">
        <p>
          <strong className="break-all text-gray-900">{fileName}</strong>: {rows.length} product(s) found.
          {skipped > 0 && ` ${skipped} line(s) without a product, such as totals, were left out.`}
        </p>
        {extraColumns.length > 0 && (
          <p>
            New fields from this file: <strong className="text-gray-900">{extraColumns.join(', ')}</strong>.
          </p>
        )}
        <p>
          If the same product is already in stock, this quantity is added to it. Importing one file twice
          counts it twice.
        </p>
      </div>
      {isMissingSupplier && <SupplierFill onFill={actions.onFillSupplier} />}
      <PreviewTable
        rows={rows}
        extraColumns={extraColumns}
        errorsByKey={errorsByKey}
        onChangeRow={actions.onChangeRow}
        onChangeExtra={actions.onChangeExtra}
        onRemoveExtraColumn={actions.onRemoveExtraColumn}
        onRemoveRow={actions.onRemoveRow}
      />
      <div className="flex flex-wrap items-center justify-end gap-3">
        {invalidCount > 0 && (
          <p role="status" className="mr-auto text-sm text-red-600">
            Fix or remove {invalidCount} row(s) marked in red.
          </p>
        )}
        <Button variant="outline" onClick={actions.onBack} disabled={submitting}>
          Other File
        </Button>
        <Button
          onClick={actions.onSubmit}
          loading={submitting}
          disabled={invalidCount > 0 || rows.length === 0}
        >
          Import {rows.length} Product(s)
        </Button>
      </div>
    </div>
  )
}

function ImportModal({ open, onClose, error, reading, onFile, onDownloadTemplate, ...preview }) {
  return (
    <Modal
      open={open}
      title="Import Inventory"
      onClose={onClose}
      maxWidthClassName={preview.fileName ? 'max-w-5xl' : 'max-w-lg'}
    >
      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {preview.fileName ? (
        <ImportPreview {...preview} />
      ) : (
        <FilePicker reading={reading} onFile={onFile} onDownloadTemplate={onDownloadTemplate} />
      )}
    </Modal>
  )
}

export default ImportModal
