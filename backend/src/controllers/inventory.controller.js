const { validationResult } = require('express-validator')
const inventoryPresenter = require('../presenters/inventory.presenter')
const { toInventoryListResponse } = require('../views/inventory.view')
const { success, failure } = require('../utils/responseHelper')
const httpStatus = require('../constants/httpStatus')
const messages = require('../constants/messages')
const asyncHandler = require('../utils/asyncHandler')

function respondIfInvalid(req, res) {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    failure(res, {
      statusCode: httpStatus.BAD_REQUEST,
      message: messages.VALIDATION_FAILED,
      errors: errors.array(),
    })
    return true
  }
  return false
}

const getInStock = asyncHandler(async (req, res) => {
  const rows = inventoryPresenter.getInStock(req.query)
  return success(res, { message: 'In-stock inventory fetched.', data: toInventoryListResponse(rows) })
})

const createInStock = asyncHandler(async (req, res) => {
  if (respondIfInvalid(req, res)) return
  const item = inventoryPresenter.createInStock(req.body, req.user)
  return success(res, { statusCode: httpStatus.CREATED, message: 'In-stock item added.', data: item })
})

const scanInStock = asyncHandler(async (req, res) => {
  if (respondIfInvalid(req, res)) return
  const result = inventoryPresenter.scanInStock(req.body.code, req.user)
  if (result.status === 'added') {
    return success(res, {
      statusCode: httpStatus.CREATED,
      message: 'Scanned item added to stock.',
      data: result,
    })
  }
  return success(res, { message: 'Product details are needed for this code.', data: result })
})

const importInStock = asyncHandler(async (req, res) => {
  if (respondIfInvalid(req, res)) return
  const summary = inventoryPresenter.importInStock(req.body.rows, req.user)
  return success(res, {
    statusCode: httpStatus.CREATED,
    message: 'Inventory imported.',
    data: summary,
  })
})

const updateInStock = asyncHandler(async (req, res) => {
  if (respondIfInvalid(req, res)) return
  const item = inventoryPresenter.updateInStock(req.params.id, req.body, req.user)
  if (!item) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'In-stock item updated.', data: item })
})

const deleteInStock = asyncHandler(async (req, res) => {
  const item = inventoryPresenter.deleteInStock(req.params.id, req.user)
  if (!item) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'In-stock item deleted.', data: item })
})

const sellInStock = asyncHandler(async (req, res) => {
  if (respondIfInvalid(req, res)) return
  const item = inventoryPresenter.sellInStock(req.params.id, req.body, req.user)
  return success(res, { statusCode: httpStatus.CREATED, message: 'Item marked as sold.', data: item })
})

const getSold = asyncHandler(async (req, res) => {
  const rows = inventoryPresenter.getSold(req.query)
  return success(res, { message: 'Sold inventory fetched.', data: toInventoryListResponse(rows) })
})

const createSold = asyncHandler(async (req, res) => {
  if (respondIfInvalid(req, res)) return
  const item = inventoryPresenter.createSold(req.body, req.user)
  return success(res, { statusCode: httpStatus.CREATED, message: 'Sold item added.', data: item })
})

const updateSold = asyncHandler(async (req, res) => {
  if (respondIfInvalid(req, res)) return
  const item = inventoryPresenter.updateSold(req.params.id, req.body, req.user)
  if (!item) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'Sold record updated.', data: item })
})

const deleteSold = asyncHandler(async (req, res) => {
  const item = inventoryPresenter.deleteSold(req.params.id, req.user)
  if (!item) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'Sold record deleted.', data: item })
})

const restoreSold = asyncHandler(async (req, res) => {
  const item = inventoryPresenter.restoreSold(req.params.id, req.user)
  if (!item) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'Item restored to in-stock inventory.', data: item })
})

module.exports = {
  getInStock,
  createInStock,
  scanInStock,
  importInStock,
  updateInStock,
  deleteInStock,
  sellInStock,
  getSold,
  createSold,
  updateSold,
  deleteSold,
  restoreSold,
}
