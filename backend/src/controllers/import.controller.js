const { validationResult } = require('express-validator')
const importService = require('../services/import.service')
const { success, failure } = require('../utils/responseHelper')
const httpStatus = require('../constants/httpStatus')
const asyncHandler = require('../utils/asyncHandler')

function createImportHandler(importRows) {
  return asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return failure(res, {
        statusCode: httpStatus.BAD_REQUEST,
        message: errors.array()[0].msg,
        errors: errors.array(),
      })
    }
    const summary = await importRows(req.body.rows, req.user)
    return success(res, {
      statusCode: httpStatus.CREATED,
      message: 'Import finished.',
      data: summary,
    })
  })
}

module.exports = {
  importInStock: createImportHandler(importService.importStock),
  importSold: createImportHandler(importService.importSold),
  importClients: createImportHandler(importService.importClients),
}
