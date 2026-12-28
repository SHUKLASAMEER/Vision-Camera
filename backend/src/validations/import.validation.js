const { body } = require('express-validator')

const MAX_IMPORT_ROWS = 1000
const MAX_TEXT_LENGTH = 200
const MAX_QTY = 9999999
const MAX_EXTRA_FIELDS = 30
const MAX_EXTRA_NAME_LENGTH = 60
const MAX_DEVICES = 100

const isShortText = (value) => typeof value === 'string' && value.length <= MAX_TEXT_LENGTH
const isFilledText = (value) => isShortText(value) && value.trim() !== ''
const isQty = (value, min) => Number.isInteger(value) && value >= min && value <= MAX_QTY

function isValidExtraFields(fields) {
  if (fields === null || typeof fields !== 'object' || Array.isArray(fields)) return false
  const entries = Object.entries(fields)
  return (
    entries.length <= MAX_EXTRA_FIELDS &&
    entries.every(
      ([name, value]) =>
        name.trim() !== '' && name.length <= MAX_EXTRA_NAME_LENGTH && isShortText(value),
    )
  )
}

function isValidDevices(devices) {
  return (
    Array.isArray(devices) &&
    devices.length <= MAX_DEVICES &&
    devices.every((device) => isFilledText(device?.deviceName) && isQty(device.qty, 1))
  )
}

const extraFieldsValidation = body('extraFields')
  .optional()
  .custom(isValidExtraFields)
  .withMessage('Extra fields must be short text.')

function createImportValidation({ required, optional, minQty, isValidRow = () => true }) {
  const isValid = (row) =>
    row !== null &&
    typeof row === 'object' &&
    required.every((field) => isFilledText(row[field])) &&
    optional.every((field) => row[field] === undefined || isShortText(row[field])) &&
    (row.extraFields === undefined || isValidExtraFields(row.extraFields)) &&
    (minQty === undefined || isQty(row.qty, minQty)) &&
    isValidRow(row)

  return [
    body('rows')
      .isArray({ min: 1, max: MAX_IMPORT_ROWS })
      .withMessage(`Import between 1 and ${MAX_IMPORT_ROWS} rows at a time.`)
      .bail()
      .custom((rows) => {
        const invalidIndex = rows.findIndex((row) => !isValid(row))
        if (invalidIndex !== -1) {
          throw new Error(`Row ${invalidIndex + 1} has missing or invalid details.`)
        }
        return true
      }),
  ]
}

const importInStockValidation = createImportValidation({
  required: ['partName', 'partCode', 'supplierName'],
  optional: ['terminalId', 'purchaseDate', 'warrantyEnd', 'location', 'notes'],
  minQty: 0,
})

const importSoldValidation = createImportValidation({
  required: ['productName', 'clientName', 'sellerName'],
  optional: [
    'terminalId', 'partCode', 'supplierName', 'saleDate', 'warrantEnd', 'location', 'software',
    'firmwareVersion', 'condition', 'remarks',
  ],
  minQty: 1,
})

const importClientsValidation = createImportValidation({
  required: ['clientName', 'companyName', 'phone', 'location', 'assignTo'],
  optional: [],
  isValidRow: (row) => row.assignedDevices === undefined || isValidDevices(row.assignedDevices),
})

module.exports = {
  extraFieldsValidation,
  importInStockValidation,
  importSoldValidation,
  importClientsValidation,
}
