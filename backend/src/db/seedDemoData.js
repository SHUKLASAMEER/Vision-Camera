const { transactional } = require('./pool')
const DEMO_DATA = [
  [require('../repositories/inventory.repository'), require('../mock/inventory.mock')],
  [require('../repositories/sold.repository'), require('../mock/sold.mock')],
  [require('../repositories/client.repository'), require('../mock/clients.mock')],
]

async function seedDemoData() {
  for (const [repository] of DEMO_DATA) {
    if ((await repository.getAll({ limit: 1 })).length > 0) return false
  }
  for (const [repository, items] of DEMO_DATA) {
    for (const item of items) await repository.insert(item)
  }
  return true
}

module.exports = { seedDemoData: transactional(seedDemoData) }
