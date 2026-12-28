import { useMemo, useState } from 'react'
import { apiClient } from '@/shared/services/apiClient'
import { useToast } from '@/shared/hooks/useToast'
import {
  MAX_IMPORT_ROWS,
  toImportPayload,
  validateImportRow,
} from '@/shared/models/importRows.model'
import { getRequiredLabels, readImportFile } from '@/shared/services/readImportFile'

const toCsvLine = (cells) => cells.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(',')

// One example row with every field, so the titles are always recognised.
function downloadSample({ noun, fields }) {
  const columns = Object.values(fields)
  const csv = [columns.map(({ label }) => label), columns.map(({ sample = '' }) => sample)]
    .map(toCsvLine)
    .join('\r\n')
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `${noun.replaceAll(' ', '-')}-import-sample.csv`
  link.click()
  URL.revokeObjectURL(url)
}

export function useImportPresenter({ schema, onImported }) {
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
    () => new Map(rows.map((row) => [row.key, validateImportRow(row, schema)])),
    [rows, schema],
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
      const result = await readImportFile(file, schema)
      if (result.rows.length === 0) throw new Error(`The table in this file has no ${schema.noun}s.`)
      if (result.rows.length > MAX_IMPORT_ROWS) {
        throw new Error(`This file has ${result.rows.length} ${schema.noun}s. Import at most ${MAX_IMPORT_ROWS} at a time.`)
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

  const fillBlanks = (field, value) => {
    setRows((prev) => prev.map((row) => (row[field].trim() ? row : { ...row, [field]: value })))
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    setError('')
    try {
      const { data } = await apiClient.post(schema.endpoint, {
        rows: rows.map((row) => toImportPayload(row, schema)),
      })
      showSuccess(`Import done: ${data.created} new, ${data.updated} ${schema.updatedText}.`)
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
      schema,
      requiredLabels: getRequiredLabels(schema),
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
      onDownloadSample: () => downloadSample(schema),
      onChangeRow: changeRow,
      onChangeExtra: changeExtra,
      onRemoveExtraColumn: removeExtraColumn,
      onRemoveRow: (key) => setRows((prev) => prev.filter((row) => row.key !== key)),
      onFillBlanks: fillBlanks,
      onBack: reset,
      onSubmit: handleSubmit,
      onClose: () => !submitting && setOpen(false),
    },
  }
}
