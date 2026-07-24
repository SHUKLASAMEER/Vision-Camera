const { body } = require('express-validator')

const PHONE_REGEX = /^[0-9+\-\s()]{7,20}$/

const createEmployeeValidation = [
  body('employeeId').trim().notEmpty().withMessage('Employee ID is required.'),
  body('fullName')
    .trim()
    .notEmpty()
    .withMessage('Full name is required.')
    .isLength({ min: 3 })
    .withMessage('Full name must be at least 3 characters.'),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required.')
    .matches(PHONE_REGEX)
    .withMessage('Enter a valid phone number.'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required.')
    .isEmail()
    .withMessage('Enter a valid email address.'),
  body('address').trim().notEmpty().withMessage('Address is required.'),
]

const updateEmployeeValidation = [
  body('employeeId').optional().trim().notEmpty().withMessage('Employee ID cannot be empty.'),
  body('fullName')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Full name cannot be empty.')
    .isLength({ min: 3 })
    .withMessage('Full name must be at least 3 characters.'),
  body('phone')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Phone number cannot be empty.')
    .matches(PHONE_REGEX)
    .withMessage('Enter a valid phone number.'),
  body('email')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Email cannot be empty.')
    .isEmail()
    .withMessage('Enter a valid email address.'),
  body('address').optional().trim().notEmpty().withMessage('Address cannot be empty.'),
]

module.exports = { createEmployeeValidation, updateEmployeeValidation }
