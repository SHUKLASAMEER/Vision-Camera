const { body } = require('express-validator')
const { extraFieldsValidation } = require('./import.validation')

const createClientValidation = [
  extraFieldsValidation,
  body('assignTo').notEmpty().withMessage('Assign to is required.'),
  body('clientName').notEmpty().withMessage('Client name is required.'),
  body('phone').notEmpty().withMessage('Phone number is required.'),
  body('location').notEmpty().withMessage('Location is required.'),
  body('companyName').notEmpty().withMessage('Company name is required.'),
  body('devices').isArray({ min: 1 }).withMessage('At least one device must be assigned.'),
  body('devices.*.inStockItemId')
    .notEmpty()
    .withMessage('Each device row needs a selected inventory item.'),
  body('devices.*.qty')
    .isInt({ min: 1 })
    .withMessage('Each device row needs a quantity of at least 1.'),
]

const updateClientValidation = [
  extraFieldsValidation,
  body('assignTo').optional().notEmpty().withMessage('Assign to cannot be empty.'),
  body('clientName').optional().notEmpty().withMessage('Client name cannot be empty.'),
  body('phone').optional().notEmpty().withMessage('Phone number cannot be empty.'),
  body('location').optional().notEmpty().withMessage('Location cannot be empty.'),
  body('companyName').optional().notEmpty().withMessage('Company name cannot be empty.'),
]

const assignDevicesValidation = [
  body('assignedDevices').isArray().withMessage('assignedDevices must be an array.'),
  body('assignedDevices.*.deviceName')
    .notEmpty()
    .withMessage('Each assigned device needs a device name.'),
  body('assignedDevices.*.qty')
    .isInt({ min: 1 })
    .withMessage('Each assigned device needs a quantity of at least 1.'),
]

module.exports = { createClientValidation, updateClientValidation, assignDevicesValidation }
