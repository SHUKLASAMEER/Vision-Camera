const activityService = require('./activity.service')
const notificationService = require('./notification.service')

// Single entry point for "something happened" — feeds both the dashboard's
// activity feed and the navbar's notification inbox from one call, so
// domain services (inventory/client/auth) don't need to know about either
// downstream system individually.
async function notify({ type, title, message, actorId }) {
  await activityService.record({ type, message, actorId })
  await notificationService.record({ type, title, message })
}

module.exports = { notify }
