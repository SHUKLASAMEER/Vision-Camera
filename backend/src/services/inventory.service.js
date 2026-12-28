const inventoryRepository = require('../repositories/inventory.repository')
const soldRepository = require('../repositories/sold.repository')
const scannedLabelRepository = require('../repositories/scannedLabel.repository')
const { transactional } = require('../db/pool')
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

async function listInStock(query = {}) {
  const { q, status, supplierName, partName, partCode, purchaseDate, sortBy, sortDir } = query
  let rows = await inventoryRepository.getAll()
  rows = applySearch(rows, IN_STOCK_SEARCH_FIELDS, q)
  rows = applyFilters(rows, { status, supplierName, partName, partCode, purchaseDate })
  rows = applySort(rows, sortBy, sortDir)
  return rows
}

async function getInStockById(id) {
  return inventoryRepository.getById(id)
}

async function addInStock(payload, actor) {
  const item = await inventoryRepository.add(payload)
  await notify({
    type: 'inventory.created',
    title: 'Inventory Added',
    message: `New inventory "${item.partName}" was added (${item.qty} unit(s)).`,
    actorId: actor?.id,
  })
  return item
}

// Rows with the same key are the same product, so their stock is added up.
function getProductKey({ partName, partCode, supplierName, warrantyEnd }) {
  const parts = [partName, partCode, supplierName, warrantyEnd]
  return JSON.stringify(parts.map((part) => String(part ?? '').trim().toLowerCase()))
}

// New values win, but a blank never wipes out a value that is already there.
function mergeExtraFields(current = {}, incoming = {}) {
  const updates = Object.entries(incoming).filter(([name, value]) => value !== '' || !(name in current))
  return { ...current, ...Object.fromEntries(updates) }
}

// Adds each product to its matching in-stock row, or creates one for it.
async function addToStock(products) {
  const itemByKey = new Map()
  for (const item of await inventoryRepository.getAll()) {
    const key = getProductKey(item)
    if (!itemByKey.has(key)) itemByKey.set(key, item)
  }

  const results = []
  for (const product of products) {
    const key = getProductKey(product)
    const existing = itemByKey.get(key)
    const item = existing
      ? await inventoryRepository.update(existing.id, {
          qty: existing.qty + product.qty,
          extraFields: mergeExtraFields(existing.extraFields, product.extraFields),
        })
      : await inventoryRepository.add({
          ...product,
          purchaseDate: product.purchaseDate || new Date().toISOString().slice(0, 10),
        })
    itemByKey.set(key, item)
    results.push({ item, isNew: !existing })
  }
  return results
}

async function addScannedLabel({ serial, product }, actor) {
  if (await scannedLabelRepository.has(serial)) {
    throw conflictError(`This label (${serial}) has already been added to inventory.`)
  }

  const [{ item }] = await addToStock([product])
  await scannedLabelRepository.add(serial, item.id)

  await notify({
    type: 'inventory.created',
    title: 'Inventory Added by QR',
    message: `Scanned ${product.qty} unit(s) of "${item.partName}" into stock (${item.qty} total).`,
    actorId: actor?.id,
  })
  return { status: 'added', item, addedQty: product.qty }
}

// App labels go straight into stock. Any other code can't be trusted to be a
// unique unit, so it changes nothing: the user confirms the details in a form.
async function scanIntoStock(rawCode, actor) {
  const parsed = parseQrCode(rawCode)
  if (parsed.type === 'invalid') throw badRequestError('This QR label is incomplete or damaged.')
  if (parsed.type === 'label') return addScannedLabel(parsed, actor)

  const items = await inventoryRepository.getAll()
  const matches = items.filter((item) => item.partCode.toLowerCase() === parsed.code.toLowerCase())
  return {
    status: 'needs_details',
    code: parsed.code,
    match: matches.length === 1 ? matches[0] : null,
  }
}

async function updateInStock(id, payload, actor) {
  const item = await inventoryRepository.update(id, payload)
  if (!item) return null
  await notify({
    type: 'inventory.updated',
    title: 'Inventory Updated',
    message: `Updated in-stock item "${item.partName}" (Terminal ${item.terminalId}).`,
    actorId: actor?.id,
  })
  return item
}

async function removeInStock(id, actor) {
  const item = await inventoryRepository.remove(id)
  if (!item) return null
  // A deleted row was likely a mistake, so let its labels be scanned again.
  await scannedLabelRepository.removeByInStockId(item.id)
  await notify({
    type: 'inventory.deleted',
    title: 'Inventory Deleted',
    message: `Removed "${item.partName}" from in-stock inventory.`,
    actorId: actor?.id,
  })
  return item
}

async function listSold(query = {}) {
  const { q, condition, clientName, partCode, productName, sortBy, sortDir } = query
  let rows = await soldRepository.getAll()
  rows = applySearch(rows, SOLD_SEARCH_FIELDS, q)
  rows = applyFilters(rows, { condition, clientName, partCode, productName })
  rows = applySort(rows, sortBy, sortDir)
  return rows
}

async function getSoldById(id) {
  return soldRepository.getById(id)
}

// Manual sold-entry path (no linked in-stock row) — kept for data entry that
// didn't originate from an in-stock item. The primary flow is
// sellFromInStock() below, which is what the frontend's "Mark Sold" action uses.
async function addSold(payload, actor) {
  const item = await soldRepository.add(payload)
  await notify({
    type: 'inventory.sold',
    title: 'Product Sold',
    message: `Recorded sale of "${item.productName}" to ${item.clientName}.`,
    actorId: actor?.id,
  })
  return item
}

async function updateSold(id, payload, actor) {
  const item = await soldRepository.update(id, payload)
  if (!item) return null
  await notify({
    type: 'sold.updated',
    title: 'Sold Record Updated',
    message: `Updated sold record for "${item.productName}" (${item.clientName}).`,
    actorId: actor?.id,
  })
  return item
}

async function removeSold(id, actor) {
  const item = await soldRepository.remove(id)
  if (!item) return null
  await notify({
    type: 'sold.deleted',
    title: 'Sold Record Deleted',
    message: `Removed sold record for "${item.productName}".`,
    actorId: actor?.id,
  })
  return item
}

async function sellFromInStock(inStockId, payload, actor) {
  const source = await inventoryRepository.getById(inStockId)
  if (!source) throw notFoundError('In-stock item not found.')

  const qtyToSell = Number(payload.qty ?? source.qty)
  if (!Number.isInteger(qtyToSell) || qtyToSell <= 0 || qtyToSell > source.qty) {
    throw badRequestError('Sale quantity must be between 1 and the available stock quantity.')
  }

  if (qtyToSell === source.qty) {
    await inventoryRepository.remove(source.id)
  } else {
    await inventoryRepository.update(source.id, { qty: source.qty - qtyToSell })
  }

  const soldItem = await soldRepository.add({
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

  await notify({
    type: 'inventory.sold',
    title: 'Product Sold',
    message: `Terminal ID ${source.terminalId} ("${source.partName}") has been marked as Sold to ${payload.clientName}.`,
    actorId: actor?.id,
  })

  return soldItem
}

async function restoreSold(soldId, actor) {
  const soldItem = await soldRepository.getById(soldId)
  if (!soldItem) return null

  await soldRepository.remove(soldId)

  const linkedItem = soldItem.inStockItemId
    ? await inventoryRepository.getById(soldItem.inStockItemId)
    : null
  if (linkedItem) {
    await inventoryRepository.update(linkedItem.id, { qty: linkedItem.qty + soldItem.qty })
  } else {
    await inventoryRepository.add({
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

  await notify({
    type: 'inventory.restored',
    title: 'Inventory Restored',
    message: `Restored ${soldItem.qty} unit(s) of "${soldItem.productName}" back to in-stock inventory.`,
    actorId: actor?.id,
  })

  return soldItem
}

module.exports = {
  mergeExtraFields,
  listInStock,
  getInStockById,
  addInStock: transactional(addInStock),
  scanIntoStock: transactional(scanIntoStock),
  addToStock: transactional(addToStock),
  updateInStock: transactional(updateInStock),
  removeInStock: transactional(removeInStock),
  listSold,
  getSoldById,
  addSold: transactional(addSold),
  updateSold: transactional(updateSold),
  removeSold: transactional(removeSold),
  sellFromInStock: transactional(sellFromInStock),
  restoreSold: transactional(restoreSold),
}
