function createNotification({ id, type, title, message, read = false, createdAt }) {
  return {
    id,
    type,
    title,
    message,
    read,
    createdAt: createdAt ?? new Date().toISOString(),
  }
}

module.exports = { createNotification }
