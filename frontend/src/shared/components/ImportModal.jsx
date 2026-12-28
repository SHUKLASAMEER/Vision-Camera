import { useState } from 'react'
import { FileUp, Loader2, Trash2, X } from 'lucide-react'
import Modal from '@/shared/components/Modal'
import Button from '@/shared/components/Button'
import { toExtraKey } from '@/shared/models/importRows.model'
import { ACCEPTED_FILES } from '@/shared/services/readImportFile'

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

function FilePicker({ requiredLabels, reading, onFile, onDownloadSample }) {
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
        The file needs column titles: {requiredLabels}. Any other column is added as a new field.{' '}
        <button
          type="button"
          onClick={onDownloadSample}
          className="font-medium text-orange-600 hover:text-orange-700 hover:underline"
        >
          Download a sample file
        </button>
      </p>
    </div>
  )
}

// Many files leave out a value that is the same for every row.
function BlankFiller({ fields, onFill }) {
  const [selected, setSelected] = useState('')
  const [value, setValue] = useState('')
  const field = fields.some(([key]) => key === selected) ? selected : fields[0][0]

  const handleFill = () => {
    onFill(field, value.trim())
    setValue('')
  }

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-700">
      <label htmlFor="import-fill-field">Fill blank</label>
      <select
        id="import-fill-field"
        value={field}
        onChange={(event) => setSelected(event.target.value)}
        className="rounded-lg border border-gray-200 px-2 py-1.5"
      >
        {fields.map(([key, { label }]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </select>
      <label htmlFor="import-fill-value">with</label>
      <input
        id="import-fill-value"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="rounded-lg border border-gray-200 px-3 py-1.5"
      />
      <Button variant="outline" className="py-1.5" disabled={!value.trim()} onClick={handleFill}>
        Fill
      </Button>
    </div>
  )
}

function PreviewTable({
  schema,
  rows,
  extraColumns,
  errorsByKey,
  onChangeRow,
  onChangeExtra,
  onRemoveRow,
  onRemoveExtraColumn,
}) {
  const [columns] = useState(() =>
    Object.entries(schema.fields)
      .filter(([key, { isOptional }]) => !isOptional || rows.some((row) => row[key]))
      .map(([key, field]) => ({ key, ...field })),
  )
  return (
    <div className="max-h-[45vh] overflow-auto rounded-lg border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="sticky top-0 z-10 bg-gray-50 text-xs text-gray-600">
          <tr>
            {columns.map(({ key, label, width = 'min-w-28' }) => (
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

function ImportPreview({ schema, fileName, rows, extraColumns, errorsByKey, invalidCount, skipped, submitting, ...actions }) {
  const blankFields = Object.entries(schema.fields).filter(
    ([key, { required }]) => required && rows.some((row) => !row[key].trim()),
  )
  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-600">
        <p>
          <strong className="break-all text-gray-900">{fileName}</strong>: {rows.length} {schema.noun}(s) found.
          {skipped > 0 && ` ${skipped} line(s) without a ${schema.noun}, such as totals, were left out.`}
        </p>
        {extraColumns.length > 0 && (
          <p>
            New fields from this file: <strong className="text-gray-900">{extraColumns.join(', ')}</strong>.
          </p>
        )}
        <p>{schema.note}</p>
      </div>
      {blankFields.length > 0 && <BlankFiller fields={blankFields} onFill={actions.onFillBlanks} />}
      <PreviewTable
        schema={schema}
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
          Import {rows.length} Row(s)
        </Button>
      </div>
    </div>
  )
}

function ImportModal({
  open,
  onClose,
  error,
  reading,
  requiredLabels,
  onFile,
  onDownloadSample,
  ...preview
}) {
  return (
    <Modal
      open={open}
      title={preview.schema.title}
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
        <FilePicker
          requiredLabels={requiredLabels}
          reading={reading}
          onFile={onFile}
          onDownloadSample={onDownloadSample}
        />
      )}
    </Modal>
  )
}

export default ImportModal
