const inStockSeed = require('../mock/inventory.mock')
const { createInStockItem } = require('../models/inventory.model')
const { createIdGenerator } = require('../utils/idGenerator')

let items = [...inStockSeed]
const nextId = createIdGenerator(items)

function getAll() {
  return items
}

function getById(id) {
  return items.find((item) => item.id === Number(id)) || null
}

function add(payload) {
  const item = createInStockItem({ id: nextId(), ...payload })
  items.push(item)
  return item
}

function update(id, patch) {
  const index = items.findIndex((item) => item.id === Number(id))
  if (index === -1) return null

  const updated = createInStockItem({
    ...items[index],
    ...patch,
    id: items[index].id,
    createdAt: items[index].createdAt,
    updatedAt: new Date().toISOString(),
  })
  items[index] = updated
  return updated
}

function remove(id) {
  const index = items.findIndex((item) => item.id === Number(id))
  if (index === -1) return null

  const [removed] = items.splice(index, 1)
  return removed
}

module.exports = { getAll, getById, add, update, remove }
