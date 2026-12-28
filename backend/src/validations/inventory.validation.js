const { body } = require('express-validator')

const { extraFieldsValidation } = require('./import.validation')

const createInStockValidation = [
  extraFieldsValidation,
  body('partName').notEmpty().withMessage('Part name is required.'),
  body('partCode').notEmpty().withMessage('Part code is required.'),
  body('supplierName').notEmpty().withMessage('Supplier name is required.'),
  body('qty').isInt({ min: 0 }).withMessage('Quantity must be a non-negative number.'),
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
  extraFieldsValidation,
  body('productName').notEmpty().withMessage('Product name is required.'),
  body('clientName').notEmpty().withMessage('Client name is required.'),
  body('sellerName').notEmpty().withMessage('Seller name is required.'),
]

const updateSoldValidation = [
  extraFieldsValidation,
  body('productName').optional().notEmpty().withMessage('Product name cannot be empty.'),
  body('clientName').optional().notEmpty().withMessage('Client name cannot be empty.'),
  body('sellerName').optional().notEmpty().withMessage('Seller name cannot be empty.'),
]

module.exports = {
  createInStockValidation,
  scanInStockValidation,
  updateInStockValidation,
  sellInStockValidation,
  createSoldValidation,
  updateSoldValidation,
}
