import { getExtraFieldNames } from '../utils/extraFields.js'

const MIN_WIDTH = 12
const MAX_WIDTH = 45

function formatDate(isoText) {
  if (!isoText) return ''
  const date = new Date(isoText)
  const pad = (number) => String(number).padStart(2, '0')
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`
}

function toCell(value) {
  if (typeof value === 'number') return { value, type: Number }
  const text = String(value ?? '')
  return text ? { value: text, type: String } : null
}

// columns: [{ label, key }] or [{ label, getValue }]. Extra fields follow, then
// the dates. Returns the sheet's cells and a fitting width for each column.
export function buildExportSheet(items, columns) {
  const allColumns = [
    ...columns.map(({ label, key, getValue }) => ({
      label,
      getValue: getValue ?? ((item) => item[key]),
    })),
    ...getExtraFieldNames(items).map((name) => ({
      label: name,
      getValue: (item) => item.extraFields?.[name],
    })),
    { label: 'Added On', getValue: (item) => formatDate(item.createdAt) },
  ]

  const header = allColumns.map(({ label }) => ({ value: label, type: String, fontWeight: 'bold' }))
  const rows = items.map((item) => allColumns.map(({ getValue }) => toCell(getValue(item))))
  const widths = allColumns.map((_, index) => {
    const longest = Math.max(...[header, ...rows].map((row) => String(row[index]?.value ?? '').length))
    return { width: Math.min(Math.max(longest + 2, MIN_WIDTH), MAX_WIDTH) }
  })
  return { data: [header, ...rows], columns: widths }
}
