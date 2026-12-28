const { execute } = require('../db/pool')
const { createTableRepository } = require('../db/tableRepository')
const { createNotification } = require('../models/notification.model')

// The inbox shows the latest ones only, or it would grow without end.
const INBOX_LIMIT = 100

const repository = createTableRepository({
  table: 'notifications',
  create: createNotification,
  columns: {
    type: ['type', 'text'],
    title: ['title', 'text'],
    message: ['message', 'text'],
    read: ['is_read', 'bool'],
    createdAt: ['created_at', 'date'],
  },
})

const getInbox = () => repository.getAll({ newestFirst: true, limit: INBOX_LIMIT })

async function markAllRead() {
  await execute('UPDATE notifications SET is_read = 1 WHERE is_read = 0')
  return getInbox()
}

async function clearAll() {
  await execute('DELETE FROM notifications')
  return []
}

module.exports = {
  ...repository,
  getInbox,
  markRead: (id) => repository.update(id, { read: true }),
  markAllRead,
  clearAll,
}
