import { useMemo, useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'
import { useToast } from '@/shared/hooks/useToast'
import { MAX_IMPORT_ROWS, validateImportRow } from '@/modules/inventory/models/importRows.model'
import { readInventoryFile } from '@/modules/inventory/presenters/readInventoryFile'

const TEMPLATE_CSV =
  'Part Name,Part Code,Supplier Name,Quantity,Purchase Date,Warranty End,Terminal ID,Location,Notes\r\n' +
  'IR Light,IR-01,Guru,10,28/12/2026,12/2028,,Rack 1,\r\n'

function toImportPayload(row) {
  const { key: _key, extraFields, ...fields } = row
  const filled = Object.entries(fields).filter(([, value]) => value.trim() !== '')
  // Blank extra values are sent too, so an empty column still becomes a field.
  return { ...Object.fromEntries(filled), extraFields, qty: Number(row.qty) }
}

function downloadTemplate() {
  const url = URL.createObjectURL(new Blob([`\uFEFF${TEMPLATE_CSV}`], { type: 'text/csv' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'inventory-import-template.csv'
  link.click()
  URL.revokeObjectURL(url)
}

export function useImportPresenter({ onImported }) {
  const { showSuccess } = useToast()
  const [open, setOpen] = useState(false)
  const [fileName, setFileName] = useState('')
  const [rows, setRows] = useState([])
  const [extraColumns, setExtraColumns] = useState([])
  const [skipped, setSkipped] = useState(0)
  const [error, setError] = useState('')
  const [reading, setReading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const errorsByKey = useMemo(
    () => new Map(rows.map(({ key, ...row }) => [key, validateImportRow(row)])),
    [rows],
  )
  const invalidCount = [...errorsByKey.values()].filter((errors) => Object.keys(errors).length > 0).length

  const reset = () => {
    setFileName('')
    setRows([])
    setExtraColumns([])
    setSkipped(0)
    setError('')
  }

  const openImport = () => {
    reset()
    setOpen(true)
  }

  const handleFile = async (event) => {
    const [file] = event.target.files
    event.target.value = ''
    if (!file) return

    reset()
    setReading(true)
    try {
      const result = await readInventoryFile(file)
      if (result.rows.length === 0) throw new Error('The table in this file has no products.')
      if (result.rows.length > MAX_IMPORT_ROWS) {
        throw new Error(`This file has ${result.rows.length} products. Import at most ${MAX_IMPORT_ROWS} at a time.`)
      }
      setRows(result.rows.map((row, index) => ({ ...row, key: index })))
      setExtraColumns(result.extraColumns)
      setSkipped(result.skipped)
      setFileName(file.name)
    } catch (err) {
      setError(err.message || 'This file could not be read.')
    } finally {
      setReading(false)
    }
  }

  const changeRow = (key, field, value) => {
    setRows((prev) => prev.map((row) => (row.key === key ? { ...row, [field]: value } : row)))
  }

  const changeExtra = (key, name, value) => {
    setRows((prev) =>
      prev.map((row) =>
        row.key === key ? { ...row, extraFields: { ...row.extraFields, [name]: value } } : row,
      ),
    )
  }

  const removeExtraColumn = (name) => {
    setExtraColumns((prev) => prev.filter((column) => column !== name))
    setRows((prev) =>
      prev.map((row) => {
        const { [name]: _removed, ...extraFields } = row.extraFields
        return { ...row, extraFields }
      }),
    )
  }

  const fillSupplier = (supplierName) => {
    setRows((prev) => prev.map((row) => (row.supplierName.trim() ? row : { ...row, supplierName })))
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    setError('')
    try {
      const { data } = await apiClient.post('/inventory/in-stock/import', {
        rows: rows.map(toImportPayload),
      })
      showSuccess(`Import done: ${data.created} new, ${data.updated} added to existing stock.`)
      setOpen(false)
      onImported()
    } catch (err) {
      setError(err.message || 'Import failed. Nothing was added.')
    } finally {
      setSubmitting(false)
    }
  }

  return {
    openImport,
    modalProps: {
      open,
      fileName,
      rows,
      extraColumns,
      errorsByKey,
      invalidCount,
      skipped,
      error,
      reading,
      submitting,
      onFile: handleFile,
      onDownloadTemplate: downloadTemplate,
      onChangeRow: changeRow,
      onChangeExtra: changeExtra,
      onRemoveExtraColumn: removeExtraColumn,
      onRemoveRow: (key) => setRows((prev) => prev.filter((row) => row.key !== key)),
      onFillSupplier: fillSupplier,
      onBack: reset,
      onSubmit: handleSubmit,
      onClose: () => !submitting && setOpen(false),
    },
  }
}
