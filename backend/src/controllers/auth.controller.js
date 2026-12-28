const { validationResult } = require('express-validator')
const authPresenter = require('../presenters/auth.presenter')
const { toAuthResponse } = require('../views/auth.view')
const { toSafeUser } = require('../models/user.model')
const userRepository = require('../repositories/user.repository.mock')
const { success, failure } = require('../utils/responseHelper')
const httpStatus = require('../constants/httpStatus')
const messages = require('../constants/messages')
const asyncHandler = require('../utils/asyncHandler')

const login = asyncHandler(async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return failure(res, {
      statusCode: httpStatus.BAD_REQUEST,
      message: messages.VALIDATION_FAILED,
      errors: errors.array(),
    })
  }

  const { email, password } = req.body
  const result = await authPresenter.login(email, password)

  if (!result) {
    return failure(res, {
      statusCode: httpStatus.UNAUTHORIZED,
      message: messages.INVALID_CREDENTIALS,
    })
  }

  return success(res, { message: 'Login successful.', data: toAuthResponse(result) })
})

const me = asyncHandler(async (req, res) => {
  const user = userRepository.findById(req.user.id)
  if (!user) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'Current user fetched.', data: toSafeUser(user) })
})

const logout = asyncHandler(async (req, res) => {
  // Stateless JWT — nothing to invalidate server-side; the client just
  // discards the token. Still record the logout as a notification.
  const user = userRepository.findById(req.user.id)
  await authPresenter.logout(user)
  return success(res, { message: 'Logged out successfully.' })
})

module.exports = { login, me, logout }
