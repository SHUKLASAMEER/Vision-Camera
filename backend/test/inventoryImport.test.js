const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const app = require('../src/app')

let server
let base
let token
const row = (overrides = {}) => ({ partName: 'Imp', partCode: 'I-1', supplierName: 'Guru', qty: 2, warrantyEnd: '', ...overrides })

async function call(method, path, body, auth = token) {
  const response = await fetch(`${base}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(auth ? { Authorization: `Bearer ${auth}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  return { status: response.status, body: await response.json() }
}
const importRows = (rows) => call('POST', '/inventory/in-stock/import', { rows })
const stock = async () => (await call('GET', '/inventory/in-stock')).body.data

before(async () => {
  server = app.listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  base = `http://127.0.0.1:${server.address().port}/api/v1`
  token = (await call('POST', '/auth/login', { email: 'admin@visioncamera.com', password: 'admin@123' }, null)).body.data.token
})
after(() => server.close())

test('requires login', async () => {
  assert.equal((await call('POST', '/inventory/in-stock/import', { rows: [row()] }, null)).status, 401)
})

test('adds new products and raises quantity of existing ones', async () => {
  const first = await importRows([row(), row({ partName: 'Other', partCode: 'O-1' }), row({ qty: 3 })])
  assert.equal(first.status, 201)
  assert.deepEqual(first.body.data, { created: 2, updated: 1, totalQty: 7 })
  assert.equal((await stock()).find((item) => item.partCode === 'I-1').qty, 5)
})

test('imports nothing when any row is invalid', async () => {
  const before = await stock()
  for (const bad of [row({ partName: ' ' }), row({ qty: -1 }), row({ qty: 1.5 }), row({ supplierName: { a: 1 } }), row({ notes: 'x'.repeat(201) }), null]) {
    assert.equal((await importRows([row({ partCode: 'NEW' }), bad])).status, 400, JSON.stringify(bad)?.slice(0, 80))
  }
  assert.deepEqual(await stock(), before)
})

test('rejects empty, oversized and non-list imports', async () => {
  for (const rows of [[], 'x', undefined, Array(1001).fill(row())]) assert.equal((await importRows(rows)).status, 400)
})

test('accepts a full-size import and ignores unknown fields', async () => {
  const rows = Array.from({ length: 1000 }, (_, i) => row({ partCode: `BULK-${i}`, notes: 'n'.repeat(150), id: 1, status: 'Hacked' }))
  assert.equal((await importRows(rows)).body.data.created, 1000)
  const item = (await stock()).find((entry) => entry.partCode === 'BULK-5')
  assert.equal(item.status, 'In Stock')
  assert.notEqual(item.id, 1)
})

test('keeps extra columns through import, repeat import, edit, sale and restore', async () => {
  const find = async () => (await stock()).find((item) => item.partCode === 'EXTRA')
  await importRows([row({ partCode: 'EXTRA', extraFields: { 'HSN Code': '8525', Price: '100' } })])
  await importRows([row({ partCode: 'EXTRA', extraFields: { Price: '120', Rack: 'B2', 'HSN Code': '', Colour: '' } })])
  assert.deepEqual((await find()).extraFields, { 'HSN Code': '8525', Price: '120', Rack: 'B2', Colour: '' })

  const { id, qty } = await find()
  assert.equal((await call('PUT', `/inventory/in-stock/${id}`, { extraFields: { Price: '130' } })).status, 200)
  const sale = await call('POST', `/inventory/in-stock/${id}/sell`, { clientName: 'X', sellerName: 'Y', qty })
  assert.deepEqual(sale.body.data.extraFields, { Price: '130' })
  await call('POST', `/inventory/sold/${sale.body.data.id}/restore`)
  assert.deepEqual((await find()).extraFields, { Price: '130' })
})

test('rejects invalid extra columns', async () => {
  const tooMany = Object.fromEntries(Array.from({ length: 31 }, (_, i) => [`c${i}`, 'x']))
  for (const extraFields of [[], null, 'x', { a: 1 }, { ' ': 'x' }, { a: 'x'.repeat(201) }, tooMany]) {
    assert.equal((await importRows([row({ extraFields })])).status, 400)
    assert.equal((await call('POST', '/inventory/in-stock', { ...row(), extraFields })).status, 400)
  }
})
