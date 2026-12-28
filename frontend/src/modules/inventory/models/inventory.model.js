export const INVENTORY_STATUS_OPTIONS = ['In Stock', 'Low Stock']
export const CONDITION_OPTIONS = ['Good', 'Not Good']

// Every extra field name used by these items, in the order first seen.
export function getExtraFieldNames(items) {
  return [...new Set(items.flatMap((item) => Object.keys(item.extraFields ?? {})))]
}

export function toExtraDetails(item) {
  return Object.entries(item.extraFields ?? {}).map(([label, value]) => ({ label, value }))
}

export function toInStockFormValues(item) {
  return {
    terminalId: item?.terminalId ?? '',
    partName: item?.partName ?? '',
    partCode: item?.partCode ?? '',
    supplierName: item?.supplierName ?? '',
    qty: item?.qty ?? '',
    purchaseDate: item?.purchaseDate ?? '',
    warrantyEnd: item?.warrantyEnd ?? '',
    status: item?.status ?? INVENTORY_STATUS_OPTIONS[0],
    location: item?.location ?? '',
    notes: item?.notes ?? '',
    extraFields: item?.extraFields ?? {},
  }
}

export function toInStockPayload(values) {
  return { ...values, qty: Number(values.qty) }
}

export function toSellFormValues(item) {
  return {
    clientName: '',
    sellerName: '',
    qty: item?.qty ?? '',
    softwareVersion: '',
    firmwareVersion: '',
    condition: CONDITION_OPTIONS[0],
    saleDate: '',
    remarks: '',
  }
}

export function toSellPayload(values) {
  return { ...values, qty: values.qty ? Number(values.qty) : undefined }
}

export function validateSellForm(values, availableQty) {
  const errors = {}
  if (!values.clientName) errors.clientName = 'Client name is required.'
  if (!values.sellerName) errors.sellerName = 'Seller name is required.'
  const qty = Number(values.qty)
  if (!values.qty || Number.isNaN(qty) || qty < 1 || qty > availableQty) {
    errors.qty = `Enter a quantity between 1 and ${availableQty}.`
  }
  return errors
}

export function toSoldFormValues(item) {
  return {
    productName: item?.productName ?? '',
    supplierName: item?.supplierName ?? '',
    clientName: item?.clientName ?? '',
    sellerName: item?.sellerName ?? '',
    partCode: item?.partCode ?? '',
    location: item?.location ?? '',
    warrantEnd: item?.warrantEnd ?? '',
    software: item?.software ?? '',
    firmwareVersion: item?.firmwareVersion ?? '',
    condition: item?.condition ?? CONDITION_OPTIONS[0],
    qty: item?.qty ?? 1,
    saleDate: item?.saleDate ?? '',
    remarks: item?.remarks ?? '',
  }
}

export function toSoldPayload(values) {
  return { ...values, qty: Number(values.qty) }
}
