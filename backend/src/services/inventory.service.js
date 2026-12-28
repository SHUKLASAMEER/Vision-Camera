const inventoryRepository = require('../repositories/inventory.repository.mock')
const soldRepository = require('../repositories/sold.repository.mock')
const scannedLabelRepository = require('../repositories/scannedLabel.repository.mock')
const { notify } = require('../services/notify')
const { parseQrCode } = require('../utils/qrCode')
const { applySearch, applyFilters, applySort } = require('../utils/queryHelpers')

const IN_STOCK_SEARCH_FIELDS = ['terminalId', 'partName', 'partCode', 'supplierName', 'location']
const SOLD_SEARCH_FIELDS = ['terminalId', 'productName', 'clientName', 'sellerName', 'partCode']

function notFoundError(message) {
  const error = new Error(message)
  error.statusCode = 404
  return error
}

function badRequestError(message) {
  const error = new Error(message)
  error.statusCode = 400
  return error
}

function conflictError(message) {
  const error = new Error(message)
  error.statusCode = 409
  return error
}

function listInStock(query = {}) {
  const { q, status, supplierName, partName, partCode, purchaseDate, sortBy, sortDir } = query
  let rows = inventoryRepository.getAll()
  rows = applySearch(rows, IN_STOCK_SEARCH_FIELDS, q)
  rows = applyFilters(rows, { status, supplierName, partName, partCode, purchaseDate })
  rows = applySort(rows, sortBy, sortDir)
  return rows
}

function getInStockById(id) {
  return inventoryRepository.getById(id)
}

function addInStock(payload, actor) {
  const item = inventoryRepository.add(payload)
  notify({
    type: 'inventory.created',
    title: 'Inventory Added',
    message: `New inventory "${item.partName}" was added (${item.qty} unit(s)).`,
    actorId: actor?.id,
  })
  return item
}

function isSameProduct(item, product) {
  return ['partName', 'partCode', 'supplierName', 'warrantyEnd'].every(
    (field) => String(item[field] ?? '').toLowerCase() === product[field].toLowerCase(),
  )
}

// New values win, but a blank never wipes out a value that is already there.
function mergeExtraFields(current = {}, incoming = {}) {
  const updates = Object.entries(incoming).filter(([name, value]) => value !== '' || !(name in current))
  return { ...current, ...Object.fromEntries(updates) }
}

// Adds to the matching in-stock row, or creates one for a new product.
function addToStock(product) {
  const existing = inventoryRepository.getAll().find((item) => isSameProduct(item, product))
  const item = existing
    ? inventoryRepository.update(existing.id, {
        qty: existing.qty + product.qty,
        extraFields: mergeExtraFields(existing.extraFields, product.extraFields),
      })
    : inventoryRepository.add({
        ...product,
        purchaseDate: product.purchaseDate || new Date().toISOString().slice(0, 10),
      })
  return { item, isNew: !existing }
}

function toImportedProduct(row) {
  const text = (field) => (row[field] ?? '').trim()
  return {
    terminalId: text('terminalId') || undefined,
    partName: text('partName'),
    partCode: text('partCode'),
    supplierName: text('supplierName'),
    qty: row.qty,
    purchaseDate: text('purchaseDate'),
    warrantyEnd: text('warrantyEnd'),
    location: text('location'),
    notes: text('notes'),
    extraFields: row.extraFields ?? {},
  }
}

// Rows are fully validated before this runs, so an import is all or nothing.
function importIntoStock(rows, actor) {
  const products = rows.map(toImportedProduct)
  const created = products.map(addToStock).filter(({ isNew }) => isNew).length
  const totalQty = products.reduce((sum, product) => sum + product.qty, 0)

  notify({
    type: 'inventory.created',
    title: 'Inventory Imported',
    message: `Imported ${rows.length} row(s) from a file (${totalQty} unit(s)).`,
    actorId: actor?.id,
  })
  return { created, updated: rows.length - created, totalQty }
}

function addScannedLabel({ serial, product }, actor) {
  if (scannedLabelRepository.has(serial)) {
    throw conflictError(`This label (${serial}) has already been added to inventory.`)
  }

  const { item } = addToStock(product)
  scannedLabelRepository.add(serial, item.id)

  notify({
    type: 'inventory.created',
    title: 'Inventory Added by QR',
    message: `Scanned ${product.qty} unit(s) of "${item.partName}" into stock (${item.qty} total).`,
    actorId: actor?.id,
  })
  return { status: 'added', item, addedQty: product.qty }
}

// App labels go straight into stock. Any other code can't be trusted to be a
// unique unit, so it changes nothing: the user confirms the details in a form.
function scanIntoStock(rawCode, actor) {
  const parsed = parseQrCode(rawCode)
  if (parsed.type === 'invalid') throw badRequestError('This QR label is incomplete or damaged.')
  if (parsed.type === 'label') return addScannedLabel(parsed, actor)

  const matches = inventoryRepository
    .getAll()
    .filter((item) => String(item.partCode).toLowerCase() === parsed.code.toLowerCase())
  return {
    status: 'needs_details',
    code: parsed.code,
    match: matches.length === 1 ? matches[0] : null,
  }
}

function updateInStock(id, payload, actor) {
  const item = inventoryRepository.update(id, payload)
  if (!item) return null
  notify({
    type: 'inventory.updated',
    title: 'Inventory Updated',
    message: `Updated in-stock item "${item.partName}" (Terminal ${item.terminalId}).`,
    actorId: actor?.id,
  })
  return item
}

function removeInStock(id, actor) {
  const item = inventoryRepository.remove(id)
  if (!item) return null
  // A deleted row was likely a mistake, so let its labels be scanned again.
  scannedLabelRepository.removeByInStockId(item.id)
  notify({
    type: 'inventory.deleted',
    title: 'Inventory Deleted',
    message: `Removed "${item.partName}" from in-stock inventory.`,
    actorId: actor?.id,
  })
  return item
}

function listSold(query = {}) {
  const { q, condition, clientName, partCode, productName, sortBy, sortDir } = query
  let rows = soldRepository.getAll()
  rows = applySearch(rows, SOLD_SEARCH_FIELDS, q)
  rows = applyFilters(rows, { condition, clientName, partCode, productName })
  rows = applySort(rows, sortBy, sortDir)
  return rows
}

function getSoldById(id) {
  return soldRepository.getById(id)
}

// Manual sold-entry path (no linked in-stock row) — kept for data entry that
// didn't originate from an in-stock item. The primary flow is
// sellFromInStock() below, which is what the frontend's "Mark Sold" action uses.
function addSold(payload, actor) {
  const item = soldRepository.add(payload)
  notify({
    type: 'inventory.sold',
    title: 'Product Sold',
    message: `Recorded sale of "${item.productName}" to ${item.clientName}.`,
    actorId: actor?.id,
  })
  return item
}

function updateSold(id, payload, actor) {
  const item = soldRepository.update(id, payload)
  if (!item) return null
  notify({
    type: 'sold.updated',
    title: 'Sold Record Updated',
    message: `Updated sold record for "${item.productName}" (${item.clientName}).`,
    actorId: actor?.id,
  })
  return item
}

function removeSold(id, actor) {
  const item = soldRepository.remove(id)
  if (!item) return null
  notify({
    type: 'sold.deleted',
    title: 'Sold Record Deleted',
    message: `Removed sold record for "${item.productName}".`,
    actorId: actor?.id,
  })
  return item
}

function sellFromInStock(inStockId, payload, actor) {
  const source = inventoryRepository.getById(inStockId)
  if (!source) throw notFoundError('In-stock item not found.')

  const qtyToSell = Number(payload.qty ?? source.qty)
  if (!Number.isInteger(qtyToSell) || qtyToSell <= 0 || qtyToSell > source.qty) {
    throw badRequestError('Sale quantity must be between 1 and the available stock quantity.')
  }

  if (qtyToSell === source.qty) {
    inventoryRepository.remove(source.id)
  } else {
    inventoryRepository.update(source.id, { qty: source.qty - qtyToSell })
  }

  const soldItem = soldRepository.add({
    terminalId: source.terminalId,
    productName: source.partName,
    supplierName: source.supplierName,
    partCode: source.partCode,
    warrantEnd: source.warrantyEnd,
    location: payload.location ?? source.location,
    qty: qtyToSell,
    clientName: payload.clientName,
    sellerName: payload.sellerName,
    software: payload.softwareVersion ?? '',
    version: payload.softwareVersion ?? '',
    firmwareVersion: payload.firmwareVersion ?? '',
    condition: payload.condition ?? 'Good',
    saleDate: payload.saleDate,
    remarks: payload.remarks ?? '',
    inStockItemId: source.id,
    extraFields: source.extraFields,
  })

  notify({
    type: 'inventory.sold',
    title: 'Product Sold',
    message: `Terminal ID ${source.terminalId} ("${source.partName}") has been marked as Sold to ${payload.clientName}.`,
    actorId: actor?.id,
  })

  return soldItem
}

function restoreSold(soldId, actor) {
  const soldItem = soldRepository.getById(soldId)
  if (!soldItem) return null

  soldRepository.remove(soldId)

  const linkedItem = soldItem.inStockItemId ? inventoryRepository.getById(soldItem.inStockItemId) : null
  if (linkedItem) {
    inventoryRepository.update(linkedItem.id, { qty: linkedItem.qty + soldItem.qty })
  } else {
    inventoryRepository.add({
      terminalId: soldItem.terminalId,
      partName: soldItem.productName,
      partCode: soldItem.partCode,
      supplierName: soldItem.supplierName,
      qty: soldItem.qty,
      purchaseDate: new Date().toISOString().slice(0, 10),
      warrantyEnd: soldItem.warrantEnd,
      location: soldItem.location,
      extraFields: soldItem.extraFields,
    })
  }

  notify({
    type: 'inventory.restored',
    title: 'Inventory Restored',
    message: `Restored ${soldItem.qty} unit(s) of "${soldItem.productName}" back to in-stock inventory.`,
    actorId: actor?.id,
  })

  return soldItem
}

module.exports = {
  listInStock,
  getInStockById,
  addInStock,
  scanIntoStock,
  importIntoStock,
  updateInStock,
  removeInStock,
  listSold,
  getSoldById,
  addSold,
  updateSold,
  removeSold,
  sellFromInStock,
  restoreSold,
}
