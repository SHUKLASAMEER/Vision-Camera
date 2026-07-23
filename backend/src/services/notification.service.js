const notificationRepository = require('../repositories/notification.repository.mock')

function list() {
  return notificationRepository.getAll()
}

function record({ type, title, message }) {
  return notificationRepository.add({ type, title, message })
}

function markRead(id) {
  return notificationRepository.markRead(id)
}

function markAllRead() {
  return notificationRepository.markAllRead()
}

function clearAll() {
  return notificationRepository.clearAll()
}

module.exports = { list, record, markRead, markAllRead, clearAll }
