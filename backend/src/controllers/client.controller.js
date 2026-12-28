const { validationResult } = require('express-validator')
const clientPresenter = require('../presenters/client.presenter')
const { toClientListResponse } = require('../views/client.view')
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

const getClients = asyncHandler(async (req, res) => {
  const clients = await clientPresenter.getClients(req.query)
  return success(res, { message: 'Clients fetched.', data: toClientListResponse(clients) })
})

const getClientById = asyncHandler(async (req, res) => {
  const client = await clientPresenter.getClientById(req.params.id)
  if (!client) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'Client fetched.', data: client })
})

const createClient = asyncHandler(async (req, res) => {
  if (respondIfInvalid(req, res)) return
  const client = await clientPresenter.createClient(req.body, req.user)
  return success(res, { statusCode: httpStatus.CREATED, message: 'Client added.', data: client })
})

const updateClient = asyncHandler(async (req, res) => {
  if (respondIfInvalid(req, res)) return
  const client = await clientPresenter.updateClient(req.params.id, req.body, req.user)
  if (!client) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'Client updated.', data: client })
})

const deleteClient = asyncHandler(async (req, res) => {
  const client = await clientPresenter.deleteClient(req.params.id, req.user)
  if (!client) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'Client deleted.', data: client })
})

const assignDevices = asyncHandler(async (req, res) => {
  if (respondIfInvalid(req, res)) return
  const client = await clientPresenter.assignDevices(req.params.id, req.body.assignedDevices, req.user)
  if (!client) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'Assigned devices updated.', data: client })
})

module.exports = {
  getClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
  assignDevices,
}
