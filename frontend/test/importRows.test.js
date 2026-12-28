import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  matchHeader as matchHeaderFor, parseCsv, parseDevices, rowsFromTable as rowsFor, toImportPayload, toIsoDate, validateImportRow as validateFor,
} from '../src/shared/models/importRows.model.js'
import { tableFromPdfPages as tableFor } from '../src/shared/models/pdfTable.model.js'
import { buildExportSheet } from '../src/shared/models/exportSheet.model.js'
import { STOCK_IMPORT_SCHEMA as STOCK } from '../src/modules/inventory/models/stockImport.schema.js'
import { SOLD_IMPORT_SCHEMA as SOLD } from '../src/modules/inventory/models/soldImport.schema.js'
import { CLIENT_IMPORT_SCHEMA as CLIENT } from '../src/modules/client/models/clientImport.schema.js'
import { SOLD_EXPORT_COLUMNS, STOCK_EXPORT_COLUMNS } from '../src/modules/inventory/models/inventoryExport.columns.js'
import { CLIENT_EXPORT_COLUMNS } from '../src/modules/client/models/clientExport.columns.js'

const matchHeader = (cells) => matchHeaderFor(cells, STOCK)
const rowsFromTable = (table) => rowsFor(table, STOCK)
const tableFromPdfPages = (pages) => tableFor(pages, STOCK)
const blankRow = Object.fromEntries([...Object.keys(STOCK.fields).map((key) => [key, '']), ['extraFields', {}]])
const validateImportRow = (row) => validateFor({ ...blankRow, ...row }, STOCK)

const pick = (row, ...keys) => keys.map((key) => row[key])

test('finds the header below a title and maps common column names', () => {
  const { rows, skipped } = rowsFromTable([
    ['Guru Traders'], [],
    ['Sr No', 'Item Description', 'Part No.', 'Vendor', 'Qty (Nos)', 'Purchase Date'],
    [1, 'IR Light', 1203, 'Guru', 5, new Date(Date.UTC(2026, 11, 3))],
    [null, null, null, null, null, null],
    [null, 'Total', null, null, 5, null],
  ])
  assert.equal(rows.length, 1)
  assert.equal(skipped, 1)
  assert.deepEqual(pick(rows[0], 'partName', 'partCode', 'supplierName', 'qty', 'purchaseDate'), ['IR Light', '1203', 'Guru', '5', '03/12/2026'])
})

test('returns null when there is no recognisable header', () => {
  assert.equal(rowsFromTable([['hello', 'world'], ['1', '2']]), null)
  assert.equal(matchHeader(['Qty', 'Date']), null)
})

test('cleans clear quantities and leaves unclear ones for the user', () => {
  const qty = (value) => rowsFromTable([['Item', 'Qty'], ['A', value]]).rows[0].qty
  assert.deepEqual(['1,200', '1,00,000', '5 pcs', '5.0', 7, '5.5', '-3', '5-6', '1e3'].map(qty), ['1200', '100000', '5', '5', '7', '5.5', '-3', '5-6', '1e3'])
})

test('flags missing and invalid values', () => {
  const row = { partName: 'A', partCode: 'B', supplierName: '', qty: '5.5', notes: '' }
  assert.deepEqual(validateImportRow(row), { supplierName: 'Required', qty: 'Whole number only' })
  assert.deepEqual(validateImportRow({ ...row, supplierName: 'G', qty: '0' }), {})
})

test('keeps every other column under its own title', () => {
  const { rows, extraColumns } = rowsFromTable([
    ['Sr No', 'Item', 'HSN Code', 'Qty', 'Price', 'Price', null, null],
    [1, 'Lens', 8525, 2, 99.5, 120, null, 'loose'],
    [2, 'IR', null, 1, null, null, null, null],
  ])
  assert.deepEqual(extraColumns, ['HSN Code', 'Price', 'Price (2)', 'Column 8'])
  assert.deepEqual(rows[0].extraFields, { 'HSN Code': '8525', Price: '99.5', 'Price (2)': '120', 'Column 8': 'loose' })
  assert.equal(rows[1].extraFields['HSN Code'], '')
  assert.deepEqual(validateImportRow({ ...rows[0], partCode: 'c', supplierName: 's', extraFields: { Price: 'x'.repeat(201) } }), { 'extra:Price': 'Too long' })
})

test('parses CSV with quotes, line breaks, BOM and semicolons', () => {
  assert.deepEqual(parseCsv('\uFEFFItem,Qty\r\n"Lens, 7"" wide",2\r\n"two\nlines",3'), [['Item', 'Qty'], ['Lens, 7" wide', '2'], ['two\nlines', '3']])
  assert.deepEqual(parseCsv('Item;Qty\nA;1\n'), [['Item', 'Qty'], ['A', '1']])
})

const at = (y, ...cells) => cells.map(([x, str]) => ({ str, x, y, width: str.length * 5, height: 10 }))

test('rebuilds a PDF table with wrapped text, blank cells and a second page', () => {
  const header = [[20, 'Sr'], [60, 'Part Name'], [200, 'Part Code'], [300, 'Supplier'], [400, 'Qty']]
  const table = tableFromPdfPages([
    [...at(800, [60, 'Stock list']), ...at(700, ...header),
      ...at(670, [20, '1'], [60, 'Vision'], [95, 'Camera'], [200, 'VC-1'], [300, 'Guru'], [405, '2']), ...at(658, [60, 'with sensor']),
      ...at(630, [20, '2'], [60, 'IR Light'], [300, 'Guru'], [405, '3'])],
    [...at(700, ...header), ...at(670, [20, '3'], [60, 'Lens'], [200, 'L-1'], [300, 'Guru'], [400, '100'])],
  ])
  const { rows } = rowsFromTable(table)
  assert.deepEqual(rows.map((row) => pick(row, 'partName', 'partCode', 'supplierName', 'qty')), [
    ['Vision Camera with sensor', 'VC-1', 'Guru', '2'], ['IR Light', '', 'Guru', '3'], ['Lens', 'L-1', 'Guru', '100'],
  ])
})

test('keeps left-aligned text under a centred title, also when a cell is blank', () => {
  const table = tableFromPdfPages([[
    ...at(700, [20, 'Sr'], [150, 'Part Name'], [300, 'Part Code'], [400, 'Qty']),
    ...at(670, [20, '1'], [45, 'Lens'], [290, 'L-1'], [410, '2']),
    ...at(640, [20, '2'], [45, 'IR'], [410, '3']),
  ]])
  assert.deepEqual(table.slice(1), [['1', 'Lens', 'L-1', '2'], ['2', 'IR', '', '3']])
})

test('returns an empty table for a PDF without text', () => {
  assert.deepEqual(tableFromPdfPages([[]]), [])
})

test('reads dates day first and rejects ones that do not exist', () => {
  assert.deepEqual(['5/1/2026', '05-01-2026', '2026-01-05', '31/02/2026', '2026', 'soon'].map(toIsoDate), ['2026-01-05', '2026-01-05', '2026-01-05', null, null, null])
})

test('reads device lists, also with dashes and commas in names', () => {
  assert.deepEqual(parseDevices('7-36mm Lens - 2, Cable - RS-23 port - 5; Stand (1), Cam x 3'), [
    { deviceName: '7-36mm Lens', qty: 2 }, { deviceName: 'Cable - RS-23 port', qty: 5 }, { deviceName: 'Stand', qty: 1 }, { deviceName: 'Cam', qty: 3 },
  ])
  assert.deepEqual(['Camera', 'Cam - 0', 'Cam - 2, Stand'].map(parseDevices), [null, null, null])
})

test('keeps companies whose name starts with Total', () => {
  const { rows, skipped } = rowsFor([['Name', 'Company', 'Mobile'], ['Asha', 'Total Engineering', 91235], ['Grand Total', '', 1]], CLIENT)
  assert.deepEqual([rows.length, rows[0].companyName, skipped], [1, 'Total Engineering', 1])
})

test('reads sold records and checks date, quantity and condition', () => {
  const { rows } = rowsFor([['Item', 'Customer', 'Sold By', 'Qty', 'Date', 'Condition', 'Bill No'], ['Lens', 'A', 'B', 1, new Date(Date.UTC(2026, 0, 5)), 'not good', 9], ['IR', 'A', 'B', 0, '31/02/2026', 'ok', 9]], SOLD)
  assert.deepEqual(validateFor(rows[0], SOLD), {})
  assert.deepEqual(toImportPayload(rows[0], SOLD), { productName: 'Lens', qty: 1, clientName: 'A', sellerName: 'B', saleDate: '2026-01-05', condition: 'Not Good', extraFields: { 'Bill No': '9' } })
  assert.deepEqual(Object.keys(validateFor(rows[1], SOLD)).sort(), ['condition', 'qty', 'saleDate'])
})

test('an exported file can be imported again without losing or inventing anything', () => {
  const createdAt = '2026-12-28T10:00:00.000Z'
  const cases = [
    [STOCK, STOCK_EXPORT_COLUMNS, { terminalId: '5', partName: 'Lens', partCode: '007', supplierName: 'G', qty: 4, purchaseDate: '12/12/2012', warrantyEnd: '07/2028', location: 'R', notes: 'n', extraFields: { HSN: '1', Empty: '' } }, { status: 'In Stock' }],
    [SOLD, SOLD_EXPORT_COLUMNS, { terminalId: '5', productName: 'Lens', partCode: 'L', supplierName: 'G', qty: 4, clientName: 'C', sellerName: 'S', saleDate: '2026-01-05', warrantEnd: '07/2028', location: 'R', software: '5', firmwareVersion: '1', condition: 'Good', remarks: 'r', extraFields: { Bill: '9' } }, {}],
    [CLIENT, CLIENT_EXPORT_COLUMNS, { clientName: 'A', companyName: 'B', phone: '+91 1', location: 'L', assignTo: 'V', assignedDevices: [{ deviceName: 'Cable - RS-23 port', qty: 5 }], extraFields: { GST: '2' } }, {}],
  ]
  for (const [schema, columns, item, ignored] of cases) {
    const { data } = buildExportSheet([{ ...item, ...ignored, createdAt }], columns)
    const { rows } = rowsFor(data.map((row) => row.map((cell) => cell?.value ?? null)), schema)
    assert.deepEqual(validateFor(rows[0], schema), {})
    assert.deepEqual(toImportPayload(rows[0], schema), item)
  }
})
