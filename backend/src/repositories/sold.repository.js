const { createTableRepository } = require('../db/tableRepository')
const { createSoldItem } = require('../models/inventory.model')

module.exports = createTableRepository({
  table: 'sold_items',
  create: createSoldItem,
  columns: {
    terminalId: ['terminal_id', 'text'],
    productName: ['product_name', 'text'],
    supplierName: ['supplier_name', 'text'],
    purchaseName: ['purchase_name', 'text'],
    warrantEnd: ['warrant_end', 'text'],
    clientName: ['client_name', 'text'],
    sellerName: ['seller_name', 'text'],
    partCode: ['part_code', 'text'],
    location: ['location', 'text'],
    software: ['software', 'text'],
    connection: ['connection', 'text'],
    version: ['version', 'text'],
    firmwareVersion: ['firmware_version', 'text'],
    condition: ['device_condition', 'text'],
    qty: ['qty', 'int'],
    saleDate: ['sale_date', 'text'],
    remarks: ['remarks', 'text'],
    inStockItemId: ['in_stock_item_id', 'int'],
    extraFields: ['extra_fields', 'json'],
    createdAt: ['created_at', 'date'],
  },
})
