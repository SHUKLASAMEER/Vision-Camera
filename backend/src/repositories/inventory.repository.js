const { createTableRepository } = require('../db/tableRepository')
const { createInStockItem } = require('../models/inventory.model')

module.exports = createTableRepository({
  table: 'in_stock_items',
  create: createInStockItem,
  columns: {
    terminalId: ['terminal_id', 'text'],
    partName: ['part_name', 'text'],
    partCode: ['part_code', 'text'],
    supplierName: ['supplier_name', 'text'],
    qty: ['qty', 'int'],
    purchaseDate: ['purchase_date', 'text'],
    warrantyEnd: ['warranty_end', 'text'],
    status: ['status', 'text'],
    location: ['location', 'text'],
    notes: ['notes', 'text'],
    extraFields: ['extra_fields', 'json'],
    createdAt: ['created_at', 'date'],
    updatedAt: ['updated_at', 'date'],
  },
})
