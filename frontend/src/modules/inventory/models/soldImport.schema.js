import { createImportSchema } from '../../../shared/models/importRows.model.js'

export const SOLD_IMPORT_SCHEMA = createImportSchema({
  title: 'Import Sold Records',
  noun: 'sold record',
  endpoint: '/inventory/sold/import',
  updatedText: 'updated',
  note: 'These are saved as past sales, so in-stock quantities do not change. Importing one file twice adds every record twice.',
  identityFields: ['productName', 'partCode'],
  anchorField: 'qty',
  fields: {
    productName: {
      label: 'Product Name', required: true, width: 'min-w-44', sample: 'IR Light',
      aliases: ['product', 'partname', 'part', 'itemname', 'item', 'description', 'itemdescription', 'productdescription', 'particulars'],
    },
    qty: {
      label: 'Quantity', required: true, type: 'qty', min: 1, width: 'min-w-24', sample: '2',
      aliases: ['qty', 'units', 'soldqty', 'quantitysold', 'qtysold', 'nos', 'pcs'],
    },
    clientName: {
      label: 'Client Name', required: true, width: 'min-w-32', sample: 'Gurunath',
      aliases: ['client', 'customer', 'customername', 'buyer', 'buyername', 'soldto', 'party', 'partyname'],
    },
    sellerName: {
      label: 'Seller Name', required: true, width: 'min-w-32', sample: 'Vivek',
      aliases: ['seller', 'soldby', 'salesperson', 'salesman', 'salesexecutive'],
    },
    saleDate: {
      label: 'Sale Date', type: 'date', sample: '28/12/2026',
      aliases: ['date', 'solddate', 'soldon', 'dateofsale', 'invoicedate'],
    },
    partCode: {
      label: 'Part Code', sample: 'IR-01',
      aliases: ['partno', 'partnumber', 'code', 'itemcode', 'productcode', 'sku', 'model', 'modelno'],
    },
    supplierName: { label: 'Supplier Name', isOptional: true, sample: 'Guru', aliases: ['supplier', 'vendor', 'vendorname'] },
    terminalId: { label: 'Terminal ID', isOptional: true, aliases: ['terminal', 'terminalno'] },
    warrantEnd: {
      label: 'Warranty End', isOptional: true, sample: '12/2028',
      aliases: ['warrantend', 'warranty', 'warrantyenddate', 'warrantyexpiry', 'warrantytill', 'warrantyupto'],
    },
    location: { label: 'Location', isOptional: true, sample: 'Ahmedabad', aliases: ['address', 'city', 'site'] },
    software: { label: 'Software Version', isOptional: true, aliases: ['software', 'softwareversion'] },
    firmwareVersion: { label: 'Firmware Version', isOptional: true, aliases: ['firmware'] },
    condition: {
      label: 'Device Condition', isOptional: true, type: 'option', options: ['Good', 'Not Good'], sample: 'Good',
      aliases: ['condition'],
    },
    remarks: { label: 'Remarks', isOptional: true, width: 'min-w-36', aliases: ['remark', 'notes', 'note', 'comments'] },
  },
})
