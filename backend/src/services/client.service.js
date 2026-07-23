const clientRepository = require('../repositories/client.repository.mock')
const { notify } = require('../services/notify')
const { applySearch, applyFilters, applySort } = require('../utils/queryHelpers')

const SEARCH_FIELDS = ['clientName', 'companyName', 'location', 'assignTo']

function listClients(query = {}) {
  const { q, location, clientName, companyName, sortBy, sortDir } = query
  let rows = clientRepository.getAll()
  rows = applySearch(rows, SEARCH_FIELDS, q)
  rows = applyFilters(rows, { location, clientName, companyName })
  rows = applySort(rows, sortBy, sortDir)
  return rows
}

function getClientById(id) {
  return clientRepository.getById(id)
}

function addClient(payload, actor) {
  const client = clientRepository.add(payload)
  notify({
    type: 'client.created',
    title: 'Client Added',
    message: `Client "${client.clientName}" has been created (${client.companyName}).`,
    actorId: actor?.id,
  })
  return client
}

function updateClient(id, payload, actor) {
  const client = clientRepository.update(id, payload)
  if (!client) return null
  notify({
    type: 'client.updated',
    title: 'Client Updated',
    message: `Updated client details for "${client.clientName}".`,
    actorId: actor?.id,
  })
  return client
}

function removeClient(id, actor) {
  const client = clientRepository.remove(id)
  if (!client) return null
  notify({
    type: 'client.deleted',
    title: 'Client Deleted',
    message: `Removed client "${client.clientName}".`,
    actorId: actor?.id,
  })
  return client
}

function assignDevices(id, assignedDevices, actor) {
  const client = clientRepository.update(id, { assignedDevices })
  if (!client) return null
  notify({
    type: 'client.devices_assigned',
    title: 'Device Assigned',
    message: `Updated assigned devices for "${client.clientName}".`,
    actorId: actor?.id,
  })
  return client
}

module.exports = {
  listClients,
  getClientById,
  addClient,
  updateClient,
  removeClient,
  assignDevices,
}
