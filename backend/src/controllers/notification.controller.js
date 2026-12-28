const notificationPresenter = require('../presenters/notification.presenter')
const { success, failure } = require('../utils/responseHelper')
const httpStatus = require('../constants/httpStatus')
const messages = require('../constants/messages')
const asyncHandler = require('../utils/asyncHandler')

const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await notificationPresenter.getNotifications()
  const unreadCount = notifications.filter((notification) => !notification.read).length
  return success(res, {
    message: 'Notifications fetched.',
    data: { notifications, unreadCount },
  })
})

const markAsRead = asyncHandler(async (req, res) => {
  const notification = await notificationPresenter.markAsRead(req.params.id)
  if (!notification) {
    return failure(res, { statusCode: httpStatus.NOT_FOUND, message: messages.NOT_FOUND })
  }
  return success(res, { message: 'Notification marked as read.', data: notification })
})

const markAllAsRead = asyncHandler(async (req, res) => {
  const notifications = await notificationPresenter.markAllAsRead()
  return success(res, { message: 'All notifications marked as read.', data: notifications })
})

const clearAll = asyncHandler(async (req, res) => {
  const notifications = await notificationPresenter.clearAll()
  return success(res, { message: 'All notifications cleared.', data: notifications })
})

module.exports = { getNotifications, markAsRead, markAllAsRead, clearAll }
