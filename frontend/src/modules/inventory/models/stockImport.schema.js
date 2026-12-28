import { createImportSchema } from '../../../shared/models/importRows.model.js'

export const STOCK_IMPORT_SCHEMA = createImportSchema({
  title: 'Import Inventory',
  noun: 'product',
  endpoint: '/inventory/in-stock/import',
  updatedText: 'added to existing stock',
  note: 'If the same product is already in stock, this quantity is added to it. Importing one file twice counts it twice.',
  identityFields: ['partName', 'partCode'],
  anchorField: 'qty',
  fields: {
    partName: {
      label: 'Part Name', required: true, width: 'min-w-44', sample: 'IR Light',
      aliases: ['part', 'productname', 'product', 'itemname', 'item', 'name', 'description', 'itemdescription', 'productdescription', 'particulars', 'material', 'materialname'],
    },
    partCode: {
      label: 'Part Code', required: true, sample: 'IR-01',
      aliases: ['partno', 'partnumber', 'code', 'itemcode', 'itemno', 'productcode', 'sku', 'model', 'modelno', 'modelnumber', 'materialcode'],
    },
    supplierName: {
      label: 'Supplier Name', required: true, width: 'min-w-32', sample: 'Guru',
      aliases: ['supplier', 'vendor', 'vendorname', 'seller', 'party', 'partyname', 'purchasedfrom'],
    },
    qty: {
      label: 'Quantity', required: true, type: 'qty', width: 'min-w-24', sample: '10',
      aliases: ['qty', 'units', 'stock', 'stockqty', 'availableqty', 'availablestock', 'qtynos', 'nos', 'pcs'],
    },
    purchaseDate: {
      label: 'Purchase Date', sample: '28/12/2026',
      aliases: ['dateofpurchase', 'purchasedon', 'invoicedate', 'date'],
    },
    warrantyEnd: {
      label: 'Warranty End', sample: '12/2028',
      aliases: ['warranty', 'warrantyenddate', 'warrantyexpiry', 'warrantytill', 'warrantyupto'],
    },
    terminalId: { label: 'Terminal ID', isOptional: true, aliases: ['terminal', 'terminalno'] },
    location: { label: 'Location', isOptional: true, sample: 'Rack 1', aliases: ['warehouse', 'rack', 'store'] },
    notes: { label: 'Notes', isOptional: true, width: 'min-w-36', aliases: ['note', 'remarks', 'remark', 'comments'] },
  },
})
