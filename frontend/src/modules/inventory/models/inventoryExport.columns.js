// Titles match the import schemas, so an exported file can be imported again.
export const STOCK_EXPORT_COLUMNS = [
  { label: 'Terminal ID', key: 'terminalId' },
  { label: 'Part Name', key: 'partName' },
  { label: 'Part Code', key: 'partCode' },
  { label: 'Supplier Name', key: 'supplierName' },
  { label: 'Quantity', key: 'qty' },
  { label: 'Purchase Date', key: 'purchaseDate' },
  { label: 'Warranty End', key: 'warrantyEnd' },
  { label: 'Stock Status', key: 'status' },
  { label: 'Location', key: 'location' },
  { label: 'Notes', key: 'notes' },
]

export const SOLD_EXPORT_COLUMNS = [
  { label: 'Terminal ID', key: 'terminalId' },
  { label: 'Product Name', key: 'productName' },
  { label: 'Part Code', key: 'partCode' },
  { label: 'Supplier Name', key: 'supplierName' },
  { label: 'Quantity', key: 'qty' },
  { label: 'Client Name', key: 'clientName' },
  { label: 'Seller Name', key: 'sellerName' },
  { label: 'Sale Date', key: 'saleDate' },
  { label: 'Warranty End', key: 'warrantEnd' },
  { label: 'Location', key: 'location' },
  { label: 'Software Version', key: 'software' },
  { label: 'Firmware Version', key: 'firmwareVersion' },
  { label: 'Device Condition', key: 'condition' },
  { label: 'Remarks', key: 'remarks' },
]
