const clientService = require('../services/client.service')

function getClients(query) {
  return clientService.listClients(query)
}

function getClientById(id) {
  return clientService.getClientById(id)
}

function createClient(payload, actor) {
  return clientService.addClient(payload, actor)
}

function updateClient(id, payload, actor) {
  return clientService.updateClient(id, payload, actor)
}

function deleteClient(id, actor) {
  return clientService.removeClient(id, actor)
}

function assignDevices(id, assignedDevices, actor) {
  return clientService.assignDevices(id, assignedDevices, actor)
}

module.exports = {
  getClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
  assignDevices,
}
