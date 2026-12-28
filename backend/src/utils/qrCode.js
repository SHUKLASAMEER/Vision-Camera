// Must match LABEL_APP_ID in frontend/src/modules/inventory/models/qrLabel.model.js
const LABEL_APP_ID = 'mould-protector'
const MAX_LABEL_QTY = 10000
const REQUIRED_TEXT_FIELDS = ['serial', 'partName', 'partCode', 'supplierName']

function isFilledText(value) {
  return typeof value === 'string' && value.trim() !== ''
}

function parseJson(text) {
  try {
    return JSON.parse(text)
  } catch {
    return null // Not JSON — an ordinary supplier code.
  }
}

// A QR is either a label printed by this app (full product details) or any
// other code, e.g. a supplier's, which only identifies itself.
function parseQrCode(rawCode) {
  const code = rawCode.trim()
  const data = parseJson(code)
  if (data?.app !== LABEL_APP_ID) return { type: 'code', code }

  const isValid =
    REQUIRED_TEXT_FIELDS.every((field) => isFilledText(data[field])) &&
    Number.isInteger(data.qty) &&
    data.qty >= 1 &&
    data.qty <= MAX_LABEL_QTY
  if (!isValid) return { type: 'invalid' }

  return {
    type: 'label',
    serial: data.serial.trim(),
    product: {
      partName: data.partName.trim(),
      partCode: data.partCode.trim(),
      supplierName: data.supplierName.trim(),
      warrantyEnd: isFilledText(data.warrantyEnd) ? data.warrantyEnd.trim() : '',
      qty: data.qty,
    },
  }
}

module.exports = { parseQrCode }
