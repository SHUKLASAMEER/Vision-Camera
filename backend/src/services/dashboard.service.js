const inventoryRepository = require('../repositories/inventory.repository')
const soldRepository = require('../repositories/sold.repository')
const clientRepository = require('../repositories/client.repository')
const activityService = require('../services/activity.service')

async function getStats() {
  const [inStock, sold, clients] = await Promise.all([
    inventoryRepository.getAll(),
    soldRepository.getAll(),
    clientRepository.getAll(),
  ])

  const availableStock = inStock.reduce((sum, item) => sum + Number(item.qty || 0), 0)
  const soldCount = sold.reduce((sum, item) => sum + Number(item.qty || 0), 0)

  return [
    { key: 'availableStock', label: 'AVAILABLE STOCK', value: availableStock },
    { key: 'sold', label: 'SOLD', value: soldCount },
    { key: 'totalClients', label: 'TOTAL CLIENTS', value: clients.length },
  ]
}

function getActivities(limit = 10) {
  return activityService.listRecent(limit)
}

module.exports = { getStats, getActivities }
