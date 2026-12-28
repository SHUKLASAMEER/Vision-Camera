const { createTableRepository } = require('../db/tableRepository')
const { createActivity } = require('../models/activity.model')

const repository = createTableRepository({
  table: 'activities',
  create: createActivity,
  columns: {
    type: ['type', 'text'],
    message: ['message', 'text'],
    actorName: ['actor_name', 'text'],
    actorRole: ['actor_role', 'text'],
    createdAt: ['created_at', 'date'],
  },
})

module.exports = {
  ...repository,
  getRecent: (limit) => repository.getAll({ newestFirst: true, limit }),
}
