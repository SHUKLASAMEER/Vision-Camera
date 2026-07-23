const seed = require('../mock/notifications.mock')
const { createNotification } = require('../models/notification.model')
const { createIdGenerator } = require('../utils/idGenerator')

let notifications = [...seed]
const nextId = createIdGenerator(notifications)

function getAll() {
  return notifications
}

function add({ type, title, message }) {
  const notification = createNotification({ id: nextId(), type, title, message })
  notifications = [notification, ...notifications]
  return notification
}

function markRead(id) {
  const index = notifications.findIndex((notification) => notification.id === Number(id))
  if (index === -1) return null
  notifications[index] = { ...notifications[index], read: true }
  return notifications[index]
}

function markAllRead() {
  notifications = notifications.map((notification) => ({ ...notification, read: true }))
  return notifications
}

function clearAll() {
  notifications = []
  return notifications
}

module.exports = { getAll, add, markRead, markAllRead, clearAll }
