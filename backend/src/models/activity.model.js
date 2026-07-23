function createActivity({ id, type, message, actorName, actorRole, createdAt }) {
  return {
    id,
    type,
    message,
    actorName,
    actorRole,
    createdAt: createdAt ?? new Date().toISOString(),
  }
}

module.exports = { createActivity }
