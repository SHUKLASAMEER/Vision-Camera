const clientRepository = require('../repositories/client.repository.mock')
const inventoryRepository = require('../repositories/inventory.repository.mock')
const inventoryService = require('../services/inventory.service')
const { notify } = require('../services/notify')
const { applySearch, applyFilters, applySort } = require('../utils/queryHelpers')

const SEARCH_FIELDS = ['clientName', 'companyName', 'location', 'assignTo']

function badRequestError(message) {
  const error = new Error(message)
  error.statusCode = 400
  return error
}

// Resolves every { inStockItemId, qty } selection against live in-stock
// inventory before anything is mutated, so a bad row (sold out from under
// the form, over-quantity, duplicate) fails the whole request instead of
// leaving inventory partially deducted.
function resolveDeviceSelections(devices = []) {
  if (!devices.length) throw badRequestError('At least one device must be assigned.')

  const seen = new Set()
  return devices.map((selection) => {
    const item = inventoryRepository.getById(selection.inStockItemId)
    if (!item) throw badRequestError('Selected device is no longer available in stock.')
    if (seen.has(item.id)) {
      throw badRequestError(`"${item.partName}" has already been added.`)
    }
    seen.add(item.id)

    const qty = Number(selection.qty)
    if (!Number.isInteger(qty) || qty <= 0) {
      throw badRequestError(`Enter a valid quantity for "${item.partName}".`)
    }
    if (qty > item.qty) {
      throw badRequestError(
        `Quantity for "${item.partName}" exceeds available stock (${item.qty}).`,
      )
    }
    return { item, qty }
  })
}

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
  const { devices, ...clientFields } = payload
  const resolved = resolveDeviceSelections(devices)

  const assignedDevices = resolved.map(({ item, qty }) => ({
    deviceName: item.partName,
    qty,
  }))

  const client = clientRepository.add({ ...clientFields, assignedDevices })

  // Each selected in-stock unit is now "installed" at this client — decrement
  // (or remove) it from in-stock and record the sale, via the same service
  // Inventory's own "Mark Sold" flow uses, so both modules stay consistent.
  resolved.forEach(({ item, qty }) => {
    inventoryService.sellFromInStock(
      item.id,
      {
        qty,
        clientName: client.clientName,
        sellerName: client.assignTo,
        saleDate: new Date().toISOString().slice(0, 10),
      },
      actor,
    )
  })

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
