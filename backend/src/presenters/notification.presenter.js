const notificationService = require('../services/notification.service')

function getNotifications() {
  return notificationService.list()
}

function markAsRead(id) {
  return notificationService.markRead(id)
}

function markAllAsRead() {
  return notificationService.markAllRead()
}

function clearAll() {
  return notificationService.clearAll()
}

module.exports = { getNotifications, markAsRead, markAllAsRead, clearAll }
