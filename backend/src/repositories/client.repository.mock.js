const clientsSeed = require('../mock/clients.mock')
const { createClient } = require('../models/client.model')
const { createIdGenerator } = require('../utils/idGenerator')

let clients = [...clientsSeed]
const nextId = createIdGenerator(clients)

function getAll() {
  return clients
}

function getById(id) {
  return clients.find((client) => client.id === Number(id)) || null
}

function add(payload) {
  const client = createClient({ id: nextId(), ...payload })
  clients.push(client)
  return client
}

function update(id, patch) {
  const index = clients.findIndex((client) => client.id === Number(id))
  if (index === -1) return null

  const updated = createClient({
    ...clients[index],
    ...patch,
    id: clients[index].id,
    createdAt: clients[index].createdAt,
    updatedAt: new Date().toISOString(),
  })
  clients[index] = updated
  return updated
}

function remove(id) {
  const index = clients.findIndex((client) => client.id === Number(id))
  if (index === -1) return null

  const [removed] = clients.splice(index, 1)
  return removed
}

module.exports = { getAll, getById, add, update, remove }
