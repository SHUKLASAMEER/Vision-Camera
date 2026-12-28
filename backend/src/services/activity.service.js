const activityRepository = require('../repositories/activity.repository')
const userRepository = require('../repositories/user.repository.mock')

async function listRecent(limit = 10) {
  return activityRepository.getRecent(limit)
}

async function record({ type, message, actorId }) {
  const actor = actorId ? userRepository.findById(actorId) : null
  return activityRepository.add({
    type,
    message,
    actorName: actor?.name ?? 'System',
    actorRole: actor?.role ?? 'system',
  })
}

module.exports = { listRecent, record }
