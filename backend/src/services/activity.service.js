const activityRepository = require('../repositories/activity.repository.mock')
const userRepository = require('../repositories/user.repository.mock')

function listRecent(limit = 10) {
  return activityRepository.getAll().slice(0, limit)
}

function record({ type, message, actorId }) {
  const actor = actorId ? userRepository.findById(actorId) : null
  return activityRepository.add({
    type,
    message,
    actorName: actor?.name ?? 'System',
    actorRole: actor?.role ?? 'system',
  })
}

module.exports = { listRecent, record }
