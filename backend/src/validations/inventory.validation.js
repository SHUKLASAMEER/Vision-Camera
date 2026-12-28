const { body } = require('express-validator')

const MAX_TEXT_LENGTH = 200
const MAX_EXTRA_FIELDS = 30
const MAX_EXTRA_NAME_LENGTH = 60

function isShortText(value) {
  return typeof value === 'string' && value.length <= MAX_TEXT_LENGTH
}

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

const extraFieldsValidation = body('extraFields')
  .optional()
  .custom(isValidExtraFields)
  .withMessage('Extra fields must be short text.')

const createInStockValidation = [
  extraFieldsValidation,
  body('partName').notEmpty().withMessage('Part name is required.'),
  body('partCode').notEmpty().withMessage('Part code is required.'),
  body('supplierName').notEmpty().withMessage('Supplier name is required.'),
  body('qty').isInt({ min: 0 }).withMessage('Quantity must be a non-negative number.'),
]

const MAX_IMPORT_ROWS = 1000
const MAX_IMPORT_QTY = 9999999
const REQUIRED_IMPORT_TEXT = ['partName', 'partCode', 'supplierName']
const OPTIONAL_IMPORT_TEXT = ['terminalId', 'purchaseDate', 'warrantyEnd', 'location', 'notes']

function isValidImportRow(row) {
  return (
    row !== null &&
    typeof row === 'object' &&
    REQUIRED_IMPORT_TEXT.every((field) => isShortText(row[field]) && row[field].trim() !== '') &&
    OPTIONAL_IMPORT_TEXT.every((field) => row[field] === undefined || isShortText(row[field])) &&
    (row.extraFields === undefined || isValidExtraFields(row.extraFields)) &&
    Number.isInteger(row.qty) &&
    row.qty >= 0 &&
    row.qty <= MAX_IMPORT_QTY
  )
}

const importInStockValidation = [
  body('rows')
    .isArray({ min: 1, max: MAX_IMPORT_ROWS })
    .withMessage(`Import between 1 and ${MAX_IMPORT_ROWS} rows at a time.`)
    .bail()
    .custom((rows) => {
      const invalidIndex = rows.findIndex((row) => !isValidImportRow(row))
      if (invalidIndex !== -1) throw new Error(`Row ${invalidIndex + 1} has missing or invalid details.`)
      return true
    }),
]

const MAX_QR_LENGTH = 2000

const scanInStockValidation = [
  body('code')
    .isString()
    .bail()
    .custom((code) => code.trim() !== '' && code.length <= MAX_QR_LENGTH)
    .withMessage('A readable QR code is required.'),
]

const updateInStockValidation = [
  extraFieldsValidation,
  body('partName').optional().notEmpty().withMessage('Part name cannot be empty.'),
  body('partCode').optional().notEmpty().withMessage('Part code cannot be empty.'),
  body('supplierName').optional().notEmpty().withMessage('Supplier name cannot be empty.'),
  body('qty').optional().isInt({ min: 0 }).withMessage('Quantity must be a non-negative number.'),
]

const sellInStockValidation = [
  body('clientName').notEmpty().withMessage('Client name is required.'),
  body('sellerName').notEmpty().withMessage('Seller name is required.'),
  body('qty').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1.'),
]

const createSoldValidation = [
  body('productName').notEmpty().withMessage('Product name is required.'),
  body('clientName').notEmpty().withMessage('Client name is required.'),
  body('sellerName').notEmpty().withMessage('Seller name is required.'),
]

const updateSoldValidation = [
  body('productName').optional().notEmpty().withMessage('Product name cannot be empty.'),
  body('clientName').optional().notEmpty().withMessage('Client name cannot be empty.'),
  body('sellerName').optional().notEmpty().withMessage('Seller name cannot be empty.'),
]

module.exports = {
  createInStockValidation,
  scanInStockValidation,
  importInStockValidation,
  updateInStockValidation,
  sellInStockValidation,
  createSoldValidation,
  updateSoldValidation,
}
