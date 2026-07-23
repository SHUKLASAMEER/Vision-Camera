const inventoryRepository = require('../repositories/inventory.repository.mock')
const soldRepository = require('../repositories/sold.repository.mock')
const { notify } = require('../services/notify')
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
