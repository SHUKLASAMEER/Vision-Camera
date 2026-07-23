const soldSeed = require('../mock/sold.mock')
const { createSoldItem } = require('../models/inventory.model')
const { createIdGenerator } = require('../utils/idGenerator')

let items = [...soldSeed]
const nextId = createIdGenerator(items)

function getAll() {
  return items
}

function getById(id) {
  return items.find((item) => item.id === Number(id)) || null
}

function add(payload) {
  const item = createSoldItem({ id: nextId(), ...payload })
  items.push(item)
  return item
}

function update(id, patch) {
  const index = items.findIndex((item) => item.id === Number(id))
  if (index === -1) return null

  const updated = createSoldItem({
    ...items[index],
    ...patch,
    id: items[index].id,
    createdAt: items[index].createdAt,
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
