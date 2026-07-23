const seed = require('../mock/activities.mock')
const { createActivity } = require('../models/activity.model')
const { createIdGenerator } = require('../utils/idGenerator')

let activities = [...seed]
const nextId = createIdGenerator(activities)

function getAll() {
  return activities
}

function add({ type, message, actorName, actorRole }) {
  const activity = createActivity({ id: nextId(), type, message, actorName, actorRole })
  activities = [activity, ...activities]
  return activity
}

module.exports = { getAll, add }
