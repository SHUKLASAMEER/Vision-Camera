export const MAX_IMPORT_ROWS = 1000
const MAX_TEXT_LENGTH = 200
const HEADER_SEARCH_ROWS = 30
const MAX_COLUMN_NAME_LENGTH = 60
export const MAX_EXTRA_COLUMNS = 30

export const REQUIRED_IMPORT_FIELDS = ['partName', 'partCode', 'supplierName', 'qty']

// Column titles people commonly use, compared without case, spaces or symbols.
const HEADER_ALIASES = {
  partName: ['partname', 'part', 'productname', 'product', 'itemname', 'item', 'name', 'description', 'itemdescription', 'productdescription', 'particulars', 'material', 'materialname'],
  partCode: ['partcode', 'partno', 'partnumber', 'code', 'itemcode', 'itemno', 'productcode', 'sku', 'model', 'modelno', 'modelnumber', 'materialcode'],
  supplierName: ['suppliername', 'supplier', 'vendor', 'vendorname', 'seller', 'party', 'partyname', 'purchasedfrom'],
  qty: ['qty', 'quantity', 'units', 'stock', 'stockqty', 'availableqty', 'availablestock', 'qtynos', 'nos', 'pcs'],
  terminalId: ['terminalid', 'terminal', 'terminalno'],
  purchaseDate: ['purchasedate', 'dateofpurchase', 'purchasedon', 'invoicedate', 'date'],
  warrantyEnd: ['warrantyend', 'warranty', 'warrantyenddate', 'warrantyexpiry', 'warrantytill', 'warrantyupto'],
  location: ['location', 'warehouse', 'rack', 'store'],
  notes: ['notes', 'note', 'remarks', 'remark', 'comments'],
}

const FIELD_BY_HEADER = new Map(
  Object.entries(HEADER_ALIASES).flatMap(([field, aliases]) => aliases.map((alias) => [alias, field])),
)

const SERIAL_NUMBER_TITLES = ['srno', 'sr', 'sno', 'slno', 'sl', 'serialno', 'no', 'index']

function normalizeHeader(value) {
  return String(value ?? '').toLowerCase().replace(/[^a-z0-9]/g, '')
}

// ['Sr No', 'Item', 'Qty'] -> [null, 'partName', 'qty']; null when the row
// doesn't look like a header. The first of two columns with one meaning wins.
export function matchHeader(cells) {
  const fields = cells.map((cell) => FIELD_BY_HEADER.get(normalizeHeader(cell)) ?? null)
  const unique = fields.map((field, index) => (fields.indexOf(field) === index ? field : null))
  const found = unique.filter(Boolean)
  const isHeader = found.length >= 2 && (found.includes('partName') || found.includes('partCode'))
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

function isTotalRow(cells) {
  return cells.some((cell) => /^(grand |sub ?)?total\b/i.test(toText(cell)))
}

// Names for the columns that match none of our fields: { index, name }. Row
// counters are dropped, and so are untitled columns without any data.
function findExtraColumns(titles, fields, body) {
  const width = Math.max(titles.length, ...body.map((cells) => cells.length))
  const columns = []
  for (let index = 0; index < width; index += 1) {
    if (fields[index]) continue
    const title = toText(titles[index]).slice(0, MAX_COLUMN_NAME_LENGTH)
    const isCounter = title === '#' || SERIAL_NUMBER_TITLES.includes(normalizeHeader(title))
    const hasData = body.some((cells) => toText(cells[index]) !== '')
    if (isCounter || (!title && !hasData)) continue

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
// that were left out because they name no product.
export function rowsFromTable(table) {
  const headerIndex = table.slice(0, HEADER_SEARCH_ROWS).findIndex((cells) => matchHeader(cells))
  if (headerIndex === -1) return null
  const fields = matchHeader(table[headerIndex])
  const body = table.slice(headerIndex + 1).filter((cells) => !matchHeader(cells))
  const extraColumns = findExtraColumns(table[headerIndex], fields, body)

  let skipped = 0
  const rows = []
  for (const cells of body) {
    if (cells.every((cell) => toText(cell) === '')) continue
    const row = Object.fromEntries(Object.keys(HEADER_ALIASES).map((field) => [field, '']))
    fields.forEach((field, index) => {
      if (field) row[field] = field === 'qty' ? toQtyText(cells[index]) : toText(cells[index])
    })
    row.extraFields = Object.fromEntries(
      extraColumns.map(({ index, name }) => [name, toText(cells[index])]),
    )
    if (isTotalRow(cells) || (!row.partName && !row.partCode)) skipped += 1
    else rows.push(row)
  }
  return { rows, skipped, extraColumns: extraColumns.map(({ name }) => name) }
}

// Extra columns can be named like our own fields, so their keys are prefixed.
export const toExtraKey = (name) => `extra:${name}`

export function validateImportRow({ extraFields, ...row }) {
  const errors = {}
  for (const field of REQUIRED_IMPORT_FIELDS) {
    if (!String(row[field]).trim()) errors[field] = 'Required'
  }
  if (!errors.qty && !/^\d{1,7}$/.test(String(row.qty).trim())) errors.qty = 'Whole number only'
  for (const [field, value] of Object.entries(row)) {
    if (field !== 'qty' && String(value).length > MAX_TEXT_LENGTH) errors[field] = 'Too long'
  }
  for (const [name, value] of Object.entries(extraFields ?? {})) {
    if (value.length > MAX_TEXT_LENGTH) errors[toExtraKey(name)] = 'Too long'
  }
  return errors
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
