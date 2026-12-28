export const MAX_IMPORT_ROWS = 1000
const MAX_TEXT_LENGTH = 200
const HEADER_SEARCH_ROWS = 30
const MAX_COLUMN_NAME_LENGTH = 60
export const MAX_EXTRA_COLUMNS = 30

// Columns our own Excel export adds, which are not data to import.
const EXPORT_ONLY_TITLES = ['stockstatus', 'addedon', 'updatedon']
const SERIAL_NUMBER_TITLES = ['srno', 'sr', 'sno', 'slno', 'sl', 'serialno', 'no', 'index']

function normalizeHeader(value) {
  return String(value ?? '').toLowerCase().replace(/[^a-z0-9]/g, '')
}

// Describes what can be imported. Each field has:
//   label, aliases (column titles without case, spaces or symbols), type
//   (see FIELD_TYPES), required, and isOptional to hide it when it is empty.
// A header must contain one of `identityFields`, and so must every row.
export function createImportSchema(definition) {
  const fieldByTitle = new Map(
    Object.entries(definition.fields).flatMap(([field, { label, aliases = [] }]) =>
      [normalizeHeader(label), ...aliases].map((title) => [title, field]),
    ),
  )
  return { ...definition, fieldByTitle }
}

// ['Sr No', 'Item', 'Qty'] -> [null, 'partName', 'qty']; null when the row
// doesn't look like a header. The first of two columns with one meaning wins.
export function matchHeader(cells, schema) {
  const fields = cells.map((cell) => schema.fieldByTitle.get(normalizeHeader(cell)) ?? null)
  const unique = fields.map((field, index) => (fields.indexOf(field) === index ? field : null))
  const found = unique.filter(Boolean)
  const isHeader = found.length >= 2 && schema.identityFields.some((field) => found.includes(field))
  return isHeader ? unique : null
}

function toText(value) {
  if (value === null || value === undefined) return ''
  if (value instanceof Date) {
    const day = String(value.getUTCDate()).padStart(2, '0')
    const month = String(value.getUTCMonth() + 1).padStart(2, '0')
    return `${day}/${month}/${value.getUTCFullYear()}`
  }
  return String(value).replace(/\s+/g, ' ').trim()
}

// '1,200' -> '1200', '5 pcs' -> '5', '5.0' -> '5'. Anything unclear is kept
// as it is, so the preview flags it instead of importing a guess.
function toQtyText(value) {
  const text = toText(value)
  const match = text.match(/^(\d{1,3}(?:,\d{2,3})+|\d+)(?:\.0+)?\s*(?:[a-z]+\.?)?$/i)
  return match ? match[1].replaceAll(',', '') : text
}

// '5/1/2026', '05-01-2026' (day first) and '2026-01-05' -> '2026-01-05'.
// Returns null for anything that isn't a real date.
export function toIsoDate(text) {
  const dayFirst = text.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/)
  const yearFirst = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)
  if (!dayFirst && !yearFirst) return null
  const [year, month, day] = (dayFirst ? dayFirst.slice(1).reverse() : yearFirst.slice(1)).map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  const isReal = date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  return isReal ? date.toISOString().slice(0, 10) : null
}

// 'Camera - 2, Stand (1)' -> [{ deviceName, qty }]. Null when any part of the
// text doesn't follow that form.
export function parseDevices(text) {
  const pattern = /\s*(.+?)\s*(?:[-:]\s*|\sx\s*|\()(\d+)\)?\s*(?:[,;]\s*|$)/iy
  const devices = []
  while (pattern.lastIndex < text.length) {
    const match = pattern.exec(text)
    if (!match || Number(match[2]) < 1) return null
    devices.push({ deviceName: match[1], qty: Number(match[2]) })
  }
  return devices
}

const checkLength = (text) => (text.length > MAX_TEXT_LENGTH ? 'Too long' : null)
const findOption = (text, { options }) =>
  options.find((option) => option.toLowerCase() === text.toLowerCase())

// How each kind of field is read from a cell, checked, and sent to the API.
const FIELD_TYPES = {
  text: { read: toText, check: checkLength, toPayload: (text) => text },
  qty: {
    read: toQtyText,
    check: (text, { min = 0 }) => {
      if (!/^\d{1,7}$/.test(text)) return 'Whole number only'
      return Number(text) < min ? `At least ${min}` : null
    },
    toPayload: Number,
  },
  date: {
    read: toText,
    check: (text) => (toIsoDate(text) ? null : 'Use DD/MM/YYYY'),
    toPayload: toIsoDate,
  },
  option: {
    read: toText,
    check: (text, field) => (findOption(text, field) ? null : `Use ${field.options.join(' or ')}`),
    toPayload: findOption,
  },
  devices: {
    read: (value) => toText(typeof value === 'string' ? value.trim().replace(/\s*\n\s*/g, ', ') : value),
    check: (text) => (parseDevices(text) ? null : 'Use: Camera - 2, Stand - 1'),
    toPayload: parseDevices,
  },
}

const getType = (field) => FIELD_TYPES[field.type ?? 'text']

function isTotalRow(cells) {
  return cells.some((cell) => /^(grand |sub[ -]?)?total\s*:?$/i.test(toText(cell)))
}

// Names for the columns that match none of our fields: { index, name }. Row
// counters and export-only columns are dropped, and so are untitled columns without any data.
function findExtraColumns(titles, fields, body) {
  const width = Math.max(titles.length, ...body.map((cells) => cells.length))
  const columns = []
  for (let index = 0; index < width; index += 1) {
    if (fields[index]) continue
    const title = toText(titles[index]).slice(0, MAX_COLUMN_NAME_LENGTH)
    const normalized = normalizeHeader(title)
    const isIgnored =
      title === '#' ||
      SERIAL_NUMBER_TITLES.includes(normalized) ||
      EXPORT_ONLY_TITLES.includes(normalized)
    const hasData = body.some((cells) => toText(cells[index]) !== '')
    if (isIgnored || (!title && !hasData)) continue

    const base = title || `Column ${index + 1}`
    let name = base
    for (let copy = 2; columns.some((column) => column.name === name); copy += 1) {
      name = `${base} (${copy})`
    }
    columns.push({ index, name })
  }
  return columns
}

// Turns raw table cells into import rows. `skipped` counts non-empty lines
// that were left out because they name nothing to import.
export function rowsFromTable(table, schema) {
  const headerIndex = table.slice(0, HEADER_SEARCH_ROWS).findIndex((cells) => matchHeader(cells, schema))
  if (headerIndex === -1) return null
  const fields = matchHeader(table[headerIndex], schema)
  const body = table.slice(headerIndex + 1).filter((cells) => !matchHeader(cells, schema))
  const extraColumns = findExtraColumns(table[headerIndex], fields, body)

  let skipped = 0
  const rows = []
  for (const cells of body) {
    if (cells.every((cell) => toText(cell) === '')) continue
    const row = Object.fromEntries(Object.keys(schema.fields).map((field) => [field, '']))
    fields.forEach((field, index) => {
      if (field) row[field] = getType(schema.fields[field]).read(cells[index])
    })
    row.extraFields = Object.fromEntries(
      extraColumns.map(({ index, name }) => [name, toText(cells[index])]),
    )
    if (isTotalRow(cells) || schema.identityFields.every((field) => !row[field])) skipped += 1
    else rows.push(row)
  }
  return { rows, skipped, extraColumns: extraColumns.map(({ name }) => name) }
}

// Extra columns can be named like our own fields, so their keys are prefixed.
export const toExtraKey = (name) => `extra:${name}`

export function validateImportRow(row, schema) {
  const errors = {}
  for (const [key, field] of Object.entries(schema.fields)) {
    const text = row[key].trim()
    const error = text ? getType(field).check(text, field) : field.required && 'Required'
    if (error) errors[key] = error
  }
  for (const [name, value] of Object.entries(row.extraFields)) {
    if (checkLength(value)) errors[toExtraKey(name)] = checkLength(value)
  }
  return errors
}

// Blank fields are left out so the API applies its own defaults. Blank extra
// values are sent, so an empty column still becomes a field.
export function toImportPayload(row, schema) {
  const filled = Object.entries(schema.fields).filter(([key]) => row[key].trim() !== '')
  return {
    ...Object.fromEntries(
      filled.map(([key, field]) => [key, getType(field).toPayload(row[key].trim(), field)]),
    ),
    extraFields: row.extraFields,
  }
}

export function parseCsv(text) {
  const source = text.replace(/^\uFEFF/, '')
  const firstLine = source.split(/\r?\n/, 1)[0]
  const delimiter = [',', ';', '\t'].reduce((best, candidate) =>
    firstLine.split(candidate).length > firstLine.split(best).length ? candidate : best,
  )

  const table = []
  let cells = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i]
    if (quoted) {
      if (char !== '"') cell += char
      else if (source[i + 1] === '"') {
        cell += '"'
        i += 1
      } else quoted = false
    } else if (char === '"' && cell === '') quoted = true
    else if (char === delimiter) {
      cells.push(cell)
      cell = ''
    } else if (char === '\n') {
      table.push([...cells, cell.replace(/\r$/, '')])
      cells = []
      cell = ''
    } else cell += char
  }
  if (cell || cells.length) table.push([...cells, cell])
  return table
}
