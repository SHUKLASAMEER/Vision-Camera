const inventoryService = require('../services/inventory.service')

function getInStock(query) {
  return inventoryService.listInStock(query)
}

function getInStockById(id) {
  return inventoryService.getInStockById(id)
}

function createInStock(payload, actor) {
  return inventoryService.addInStock(payload, actor)
}

function scanInStock(code, actor) {
  return inventoryService.scanIntoStock(code, actor)
}

function importInStock(rows, actor) {
  return inventoryService.importIntoStock(rows, actor)
}

function updateInStock(id, payload, actor) {
  return inventoryService.updateInStock(id, payload, actor)
}

function deleteInStock(id, actor) {
  return inventoryService.removeInStock(id, actor)
}

function sellInStock(id, payload, actor) {
  return inventoryService.sellFromInStock(id, payload, actor)
}

function getSold(query) {
  return inventoryService.listSold(query)
}

function createSold(payload, actor) {
  return inventoryService.addSold(payload, actor)
}

function updateSold(id, payload, actor) {
  return inventoryService.updateSold(id, payload, actor)
}

function deleteSold(id, actor) {
  return inventoryService.removeSold(id, actor)
}

function restoreSold(id, actor) {
  return inventoryService.restoreSold(id, actor)
}

module.exports = {
  getInStock,
  getInStockById,
  createInStock,
  scanInStock,
  importInStock,
  updateInStock,
  deleteInStock,
  sellInStock,
  getSold,
  createSold,
  updateSold,
  deleteSold,
  restoreSold,
}
