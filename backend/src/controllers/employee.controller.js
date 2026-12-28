const { validationResult } = require('express-validator')
const employeePresenter = require('../presenters/employee.presenter')
const { toEmployeeListResponse } = require('../views/employee.view')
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

const getEmployees = asyncHandler(async (req, res) => {
  const employees = await employeePresenter.getEmployees(req.query)
  return success(res, { message: 'Employees fetched.', data: toEmployeeListResponse(employees) })
})

const getEmployeeById = asyncHandler(async (req, res) => {
  const employee = await employeePresenter.getEmployeeById(req.params.id)
  if (!employee) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'Employee fetched.', data: employee })
})

const createEmployee = asyncHandler(async (req, res) => {
  if (respondIfInvalid(req, res)) return
  const employee = await employeePresenter.createEmployee(req.body, req.user)
  return success(res, {
    statusCode: httpStatus.CREATED,
    message: 'Employee added.',
    data: employee,
  })
})

const updateEmployee = asyncHandler(async (req, res) => {
  if (respondIfInvalid(req, res)) return
  const employee = await employeePresenter.updateEmployee(req.params.id, req.body, req.user)
  if (!employee) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'Employee updated.', data: employee })
})

const deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await employeePresenter.deleteEmployee(req.params.id, req.user)
  if (!employee) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'Employee deleted.', data: employee })
})

module.exports = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
}
