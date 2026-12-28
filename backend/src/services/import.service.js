const clientRepository = require('../repositories/client.repository')
const soldRepository = require('../repositories/sold.repository')
const { transactional } = require('../db/pool')
const { addToStock, mergeExtraFields } = require('../services/inventory.service')
const { notify } = require('../services/notify')

// Every import is all or nothing: rows are validated before this runs, and a
// failure while saving rolls the whole file back.

const getText = (row, field) => (row[field] ?? '').trim()

function pickText(row, fields) {
  return Object.fromEntries(fields.map((field) => [field, getText(row, field)]))
}

const sumQty = (rows) => rows.reduce((sum, row) => sum + row.qty, 0)

async function importStock(rows, actor) {
  const textFields = ['partName', 'partCode', 'supplierName', 'purchaseDate', 'warrantyEnd', 'location', 'notes']
  const results = await addToStock(
    rows.map((row) => ({
      ...pickText(row, textFields),
      terminalId: getText(row, 'terminalId') || undefined,
      qty: row.qty,
      extraFields: row.extraFields ?? {},
    })),
  )
  const created = results.filter(({ isNew }) => isNew).length
  await notify({
    type: 'inventory.created',
    title: 'Inventory Imported',
    message: `Imported ${rows.length} row(s) from a file (${sumQty(rows)} unit(s)).`,
    actorId: actor?.id,
  })
  return { created, updated: rows.length - created }
}

// Records past sales. It doesn't touch in-stock quantities.
async function importSold(rows, actor) {
  const textFields = [
    'productName', 'clientName', 'sellerName', 'partCode', 'supplierName', 'saleDate',
    'warrantEnd', 'location', 'software', 'firmwareVersion', 'remarks',
  ]
  for (const row of rows) {
    await soldRepository.add({
      ...pickText(row, textFields),
      version: getText(row, 'software'),
      terminalId: getText(row, 'terminalId') || undefined,
      condition: getText(row, 'condition') || undefined,
      qty: row.qty,
      extraFields: row.extraFields ?? {},
    })
  }
  await notify({
    type: 'inventory.sold',
    title: 'Sold Records Imported',
    message: `Imported ${rows.length} sold record(s) from a file (${sumQty(rows)} unit(s)).`,
    actorId: actor?.id,
  })
  return { created: rows.length, updated: 0 }
}

const getClientKey = ({ clientName, companyName }) =>
  JSON.stringify([clientName, companyName].map((part) => part.trim().toLowerCase()))

// A client already saved under the same name and company is updated.
async function importClients(rows, actor) {
  const clients = await clientRepository.getAll()
  const clientByKey = new Map(clients.map((client) => [getClientKey(client), client]))

  let created = 0
  for (const row of rows) {
    const details = pickText(row, ['clientName', 'companyName', 'phone', 'location', 'assignTo'])
    const existing = clientByKey.get(getClientKey(details))
    const devices = row.assignedDevices?.length ? { assignedDevices: row.assignedDevices } : {}
    const client = existing
      ? await clientRepository.update(existing.id, {
          ...details,
          ...devices,
          extraFields: mergeExtraFields(existing.extraFields, row.extraFields),
        })
      : await clientRepository.add({ ...details, ...devices, extraFields: row.extraFields ?? {} })
    clientByKey.set(getClientKey(details), client)
    if (!existing) created += 1
  }
  await notify({
    type: 'client.created',
    title: 'Clients Imported',
    message: `Imported ${rows.length} client(s) from a file.`,
    actorId: actor?.id,
  })
  return { created, updated: rows.length - created }
}

module.exports = {
  importStock: transactional(importStock),
  importSold: transactional(importSold),
  importClients: transactional(importClients),
}
