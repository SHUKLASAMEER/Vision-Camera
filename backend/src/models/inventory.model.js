const INVENTORY_STATUS = {
  IN_STOCK: 'In Stock',
  LOW_STOCK: 'Low Stock',
}

function createInStockItem({
  id,
  terminalId = 'N.A.',
  partName,
  partCode,
  supplierName,
  qty,
  purchaseDate,
  warrantyEnd,
  status = INVENTORY_STATUS.IN_STOCK,
  location = '',
  notes = '',
  extraFields = {},
  createdAt,
  updatedAt,
}) {
  const now = new Date().toISOString()
  return {
    id,
    terminalId,
    partName,
    partCode,
    supplierName,
    qty: Number(qty),
    purchaseDate,
    warrantyEnd,
    status,
    location,
    notes,
    extraFields, // Columns from an imported file that have no field of their own.
    createdAt: createdAt ?? now,
    updatedAt: updatedAt ?? now,
  }
}

function createSoldItem({
  id,
  terminalId = 'N.A.',
  productName,
  supplierName,
  purchaseName = '',
  warrantEnd,
  clientName,
  sellerName,
  partCode,
  location = '',
  software = '',
  connection = '',
  version = '',
  firmwareVersion = '',
  condition = 'Good',
  qty = 1,
  saleDate,
  remarks = '',
  inStockItemId = null,
  extraFields = {},
  createdAt,
}) {
  const now = new Date().toISOString()
  return {
    id,
    terminalId,
    productName,
    supplierName,
    purchaseName,
    warrantEnd,
    clientName,
    sellerName,
    partCode,
    location,
    software,
    connection,
    version,
    firmwareVersion,
    condition,
    qty: Number(qty),
    saleDate: saleDate ?? now.slice(0, 10),
    remarks,
    inStockItemId,
    extraFields,
    createdAt: createdAt ?? now,
  }
}

module.exports = { createInStockItem, createSoldItem, INVENTORY_STATUS }
