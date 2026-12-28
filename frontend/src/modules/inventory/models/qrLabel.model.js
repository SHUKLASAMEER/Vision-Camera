// Must match LABEL_APP_ID in backend/src/utils/qrCode.js
const LABEL_APP_ID = 'mould-protector'
const LABEL_VERSION = 1
const SERIAL_CHARS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ' // 32 chars, no 0/O or 1/I
const SERIAL_LENGTH = 10
const MAX_TEXT_LENGTH = 100
const MAX_LABEL_QTY = 10000
export const MAX_LABELS = 100

export function toLabelFormValues(item) {
  return {
    partName: item?.partName ?? '',
    partCode: item?.partCode ?? '',
    supplierName: item?.supplierName ?? '',
    warrantyEnd: item?.warrantyEnd ?? '',
    qty: 1,
    count: 1,
  }
}

function isWholeNumberBetween(value, min, max) {
  const number = Number(value)
  return value !== '' && Number.isInteger(number) && number >= min && number <= max
}

export function validateLabelForm(values) {
  const errors = {}
  if (!values.partName.trim()) errors.partName = 'Part name is required.'
  if (!values.partCode.trim()) errors.partCode = 'Part code is required.'
  if (!values.supplierName.trim()) errors.supplierName = 'Supplier name is required.'
  for (const key of ['partName', 'partCode', 'supplierName', 'warrantyEnd']) {
    if (values[key].length > MAX_TEXT_LENGTH) errors[key] = `Use at most ${MAX_TEXT_LENGTH} characters.`
  }
  if (!isWholeNumberBetween(values.qty, 1, MAX_LABEL_QTY)) {
    errors.qty = `Enter a whole number from 1 to ${MAX_LABEL_QTY}.`
  }
  if (!isWholeNumberBetween(values.count, 1, MAX_LABELS)) {
    errors.count = `Enter a whole number from 1 to ${MAX_LABELS}.`
  }
  return errors
}

function createSerial() {
  const bytes = crypto.getRandomValues(new Uint8Array(SERIAL_LENGTH))
  return `MP-${Array.from(bytes, (byte) => SERIAL_CHARS[byte % SERIAL_CHARS.length]).join('')}`
}

// One entry per label, each with its own serial so it can only be added once.
export function createLabels(values) {
  const product = {
    partName: values.partName.trim(),
    partCode: values.partCode.trim(),
    supplierName: values.supplierName.trim(),
    warrantyEnd: values.warrantyEnd.trim(),
    qty: Number(values.qty),
  }
  return Array.from({ length: Number(values.count) }, () => {
    const serial = createSerial()
    return {
      ...product,
      serial,
      text: JSON.stringify({ app: LABEL_APP_ID, v: LABEL_VERSION, serial, ...product }),
    }
  })
}
