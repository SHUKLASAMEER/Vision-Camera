const { createSoldItem } = require('../models/inventory.model')

const soldRows = [
  { terminalId: '56820156355', productName: 'Vision Camera', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 5, connection: 'V0.1', version: 'V0.1', condition: 'Good' },
  { terminalId: '56820156355', productName: 'Vision Camera Sensor', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 100, connection: 'V1.5', version: 'V1.5', condition: 'Good' },
  { terminalId: '56820156355', productName: '7-36mm Lens', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 2, connection: 'V1.5', version: 'V1.5', condition: 'Good' },
  { terminalId: 'N.A.', productName: '13.3 Inch Touch Display', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 1, connection: 'V1.5', version: 'V1.5', condition: 'Not Good' },
  { terminalId: 'N.A.', productName: 'IR Light Souce', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 2, connection: 'V1.5', version: 'V1.5', condition: 'Not Good' },
  { terminalId: 'N.A.', productName: 'I/O Controller', supplierName: 'Guru', purchaseName: 'Jairam', warrantEnd: '07/2028', clientName: 'Santhosh', sellerName: 'Vivek', partCode: 'MP001203', location: 'B,21 Makarba Ahmedabad', software: 8, connection: 'V1.5', version: 'V1.5', condition: 'Good' },
].map((row, index) => createSoldItem({ id: index + 1, ...row }))

module.exports = soldRows
