const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { startTestApi } = require('./helpers')
const { closePool, transactional, execute } = require('../src/db/pool')
const { createSchema } = require('../src/db/schema')
const { seedDemoData } = require('../src/db/seedDemoData')

let api
const list = async (path) => (await api.call('GET', path)).body.data
const sold = (overrides) => ({ productName: 'P', clientName: 'C', sellerName: 'S', qty: 2, ...overrides })
const client = (overrides) => ({ clientName: 'Asha', companyName: 'Asha Co', phone: '1', location: 'Surat', assignTo: 'Vivek', ...overrides })

before(async () => {
  api = await startTestApi()
})
after(() => api.stop())

test('keeps data after the connection is closed and the schema step runs again', async () => {
  const created = await api.call('POST', '/inventory/in-stock', {
    partName: 'लेंस 7"', partCode: 'KEEP', supplierName: "O'Neil", qty: 3, extraFields: { Zeta: '1', A: '2' },
  })
  assert.equal(created.status, 201)
  await closePool()
  await createSchema()
  assert.equal(await seedDemoData(), false)
  const saved = (await list('/inventory/in-stock')).find((item) => item.partCode === 'KEEP')
  assert.deepEqual(saved, created.body.data)
  assert.deepEqual(Object.keys(saved.extraFields), ['Zeta', 'A'])
})

test('rolls everything back when a step fails', async () => {
  const count = async () => (await list('/inventory/in-stock')).length
  const before = await count()
  const failing = transactional(async () => {
    await execute('DELETE FROM in_stock_items')
    throw new Error('stop')
  })
  await assert.rejects(failing(), /stop/)
  assert.equal(await count(), before)
})

test('never sells the same units twice at the same moment', async () => {
  const { id } = (await api.call('POST', '/inventory/in-stock', { partName: 'R', partCode: 'RACE', supplierName: 'G', qty: 3 })).body.data
  const sales = await Promise.all(
    Array.from({ length: 8 }, () => api.call('POST', `/inventory/in-stock/${id}/sell`, { clientName: 'X', sellerName: 'Y', qty: 1 })),
  )
  assert.equal(sales.filter((sale) => sale.status === 201).length, 3)
  assert.equal((await list('/inventory/sold')).filter((item) => item.partCode === 'RACE').length, 3)
})

test('creates one row when a new product is scanned from two labels at once', async () => {
  const scan = (serial) => api.call('POST', '/inventory/in-stock/scan', { code: JSON.stringify({ app: 'mould-protector', v: 1, serial, partName: 'N', partCode: 'TWIN', supplierName: 'G', qty: 1 }) })
  await Promise.all(['T-1', 'T-2', 'T-3'].map(scan))
  const rows = (await list('/inventory/in-stock')).filter((item) => item.partCode === 'TWIN')
  assert.deepEqual(rows.map((item) => item.qty), [3])
})

test('adding a client moves its devices from stock to sold, or changes nothing', async () => {
  const { id } = (await api.call('POST', '/inventory/in-stock', { partName: 'Dev', partCode: 'DEV', supplierName: 'G', qty: 5 })).body.data
  const qty = async () => (await list('/inventory/in-stock')).find((item) => item.id === id)?.qty
  const bad = await api.call('POST', '/clients', { ...client({ clientName: 'Bad' }), devices: [{ inStockItemId: id, qty: 2 }, { inStockItemId: 99999, qty: 1 }] })
  assert.equal(bad.status, 400)
  assert.equal(await qty(), 5)
  const good = await api.call('POST', '/clients', { ...client({ clientName: 'Good' }), devices: [{ inStockItemId: id, qty: 2 }] })
  assert.equal(good.status, 201)
  assert.equal(good.body.data.devicesInstalled, 'Dev - 2')
  assert.equal(await qty(), 3)
})

test('imports sold records without changing stock', async () => {
  const stockBefore = await list('/inventory/in-stock')
  const result = await api.call('POST', '/inventory/sold/import', { rows: [sold({ partCode: 'S-1', saleDate: '2026-01-05', extraFields: { Bill: '77' } }), sold({ partCode: 'S-2' })] })
  assert.deepEqual(result.body.data, { created: 2, updated: 0 })
  const rows = await list('/inventory/sold')
  const saved = rows.find((item) => item.partCode === 'S-1')
  assert.deepEqual([saved.saleDate, saved.condition, saved.terminalId, saved.extraFields], ['2026-01-05', 'Good', 'N.A.', { Bill: '77' }])
  assert.equal(rows.find((item) => item.partCode === 'S-2').saleDate, '')
  assert.deepEqual(await list('/inventory/in-stock'), stockBefore)
  assert.equal((await api.call('POST', '/inventory/sold/import', { rows: [sold(), sold({ qty: 0 })] })).status, 400)
})

test('imports clients, and updates the ones that already exist', async () => {
  const devices = [{ deviceName: 'Cam', qty: 2 }]
  const post = (rows) => api.call('POST', '/clients/import', { rows })
  assert.deepEqual((await post([client({ assignedDevices: devices, extraFields: { GST: '24' } })])).body.data, { created: 1, updated: 0 })
  assert.deepEqual((await post([client({ clientName: 'ASHA', phone: '2' })])).body.data, { created: 0, updated: 1 })
  const saved = (await list('/clients')).filter((item) => item.companyName === 'Asha Co' && item.clientName === 'ASHA')
  assert.equal(saved.length, 1)
  assert.deepEqual([saved[0].phone, saved[0].assignedDevices, saved[0].extraFields], ['2', devices, { GST: '24' }])
  for (const bad of [client({ phone: '' }), client({ assignedDevices: [{ deviceName: '', qty: 1 }] }), client({ assignedDevices: 'x' })]) {
    const result = await post([bad])
    assert.equal(result.status, 400)
    assert.match(result.body.message, /Row 1/)
  }
})

test('covers employees, notifications, dashboard and restore', async () => {
  const employee = { employeeId: 'E1', fullName: 'Ravi Shah', phone: '9999999999', email: 'r@x.in', address: 'A' }
  assert.equal((await api.call('POST', '/employees', employee)).status, 201)
  assert.equal((await api.call('POST', '/employees', { ...employee, employeeId: 'E2', email: 'R@X.in' })).status, 400)
  assert.equal((await list('/employees')).length, 1)

  const inbox = await list('/notifications')
  assert.ok(inbox.unreadCount > 0)
  assert.ok(inbox.notifications[0].id > inbox.notifications[1].id)
  assert.equal((await api.call('PUT', `/notifications/${inbox.notifications[0].id}/read`)).body.data.read, true)
  await api.call('PUT', '/notifications/read-all')
  assert.equal((await list('/notifications')).unreadCount, 0)
  await api.call('DELETE', '/notifications')
  assert.equal((await list('/notifications')).notifications.length, 0)

  const dashboard = await list('/dashboard?activityLimit=3')
  assert.equal(dashboard.activities.length, 3)
  assert.equal(typeof dashboard.stats[0].value, 'number')

  const [first] = await list('/inventory/sold')
  assert.equal((await api.call('POST', `/inventory/sold/${first.id}/restore`)).status, 200)
  assert.equal((await api.call('POST', `/inventory/sold/${first.id}/restore`)).status, 404)
})

test('reports values that are too long without exposing database details', async () => {
  const result = await api.call('POST', '/inventory/in-stock', { partName: 'x'.repeat(300), partCode: 'L', supplierName: 'G', qty: 1 })
  assert.equal(result.status, 400)
  assert.equal(result.body.message, 'One of the values is too long.')
})
