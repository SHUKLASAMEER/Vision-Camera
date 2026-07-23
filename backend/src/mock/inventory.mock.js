const { createInStockItem } = require('../models/inventory.model')

const inStockRows = [
  { terminalId: '56820156355', partName: 'Vision Camera', partCode: 'MP001203', supplierName: 'Guru', qty: 5, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: '56820156355', partName: 'Vision Camera Sensor', partCode: 'MP001203', supplierName: 'Guru', qty: 100, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: '56820156355', partName: '7-36mm Lens', partCode: 'MP001203', supplierName: 'Guru', qty: 2, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: 'N.A.', partName: '13.3 Inch Touch Display', partCode: 'MP001203', supplierName: 'Guru', qty: 1, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: 'N.A.', partName: 'IR Light Souce', partCode: 'MP001203', supplierName: 'Guru', qty: 2, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
  { terminalId: 'N.A.', partName: 'I/O Controller', partCode: 'MP001203', supplierName: 'Guru', qty: 8, purchaseDate: '12/12/2012', warrantyEnd: '07/2028' },
].map((row, index) => createInStockItem({ id: index + 1, ...row }))

module.exports = inStockRows
