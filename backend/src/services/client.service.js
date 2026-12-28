const clientRepository = require('../repositories/client.repository')
const inventoryRepository = require('../repositories/inventory.repository')
const inventoryService = require('../services/inventory.service')
const { transactional } = require('../db/pool')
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
async function resolveDeviceSelections(devices = []) {
  if (!devices.length) throw badRequestError('At least one device must be assigned.')

  const seen = new Set()
  const resolved = []
  for (const selection of devices) {
    const item = await inventoryRepository.getById(selection.inStockItemId)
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
    resolved.push({ item, qty })
  }
  return resolved
}

async function listClients(query = {}) {
  const { q, location, clientName, companyName, sortBy, sortDir } = query
  let rows = await clientRepository.getAll()
  rows = applySearch(rows, SEARCH_FIELDS, q)
  rows = applyFilters(rows, { location, clientName, companyName })
  rows = applySort(rows, sortBy, sortDir)
  return rows
}

async function getClientById(id) {
  return clientRepository.getById(id)
}

async function addClient(payload, actor) {
  const { devices, ...clientFields } = payload
  const resolved = await resolveDeviceSelections(devices)

  const assignedDevices = resolved.map(({ item, qty }) => ({
    deviceName: item.partName,
    qty,
  }))

  const client = await clientRepository.add({ ...clientFields, assignedDevices })

  // Each selected in-stock unit is now "installed" at this client — decrement
  // (or remove) it from in-stock and record the sale, via the same service
  // Inventory's own "Mark Sold" flow uses, so both modules stay consistent.
  for (const { item, qty } of resolved) {
    await inventoryService.sellFromInStock(
      item.id,
      {
        qty,
        clientName: client.clientName,
        sellerName: client.assignTo,
        saleDate: new Date().toISOString().slice(0, 10),
      },
      actor,
    )
  }

  await notify({
    type: 'client.created',
    title: 'Client Added',
    message: `Client "${client.clientName}" has been created (${client.companyName}).`,
    actorId: actor?.id,
  })
  return client
}

async function updateClient(id, payload, actor) {
  const client = await clientRepository.update(id, payload)
  if (!client) return null
  await notify({
    type: 'client.updated',
    title: 'Client Updated',
    message: `Updated client details for "${client.clientName}".`,
    actorId: actor?.id,
  })
  return client
}

async function removeClient(id, actor) {
  const client = await clientRepository.remove(id)
  if (!client) return null
  await notify({
    type: 'client.deleted',
    title: 'Client Deleted',
    message: `Removed client "${client.clientName}".`,
    actorId: actor?.id,
  })
  return client
}

async function assignDevices(id, assignedDevices, actor) {
  const client = await clientRepository.update(id, { assignedDevices })
  if (!client) return null
  await notify({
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
  addClient: transactional(addClient),
  updateClient: transactional(updateClient),
  removeClient: transactional(removeClient),
  assignDevices: transactional(assignDevices),
}
