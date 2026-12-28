const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const app = require('../src/app')

let server
let base
let token

function label(overrides = {}) {
  return JSON.stringify({
    app: 'mould-protector',
    v: 1,
    serial: 'MP-TEST-1',
    partName: 'Test Camera',
    partCode: 'TC-1',
    supplierName: 'Guru',
    qty: 1,
    warrantyEnd: '07/2030',
    ...overrides,
  })
}

async function call(method, path, body, auth = token) {
  const response = await fetch(`${base}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(auth ? { Authorization: `Bearer ${auth}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  return { status: response.status, body: await response.json() }
}

const scan = (code) => call('POST', '/inventory/in-stock/scan', { code })
const stock = async () => (await call('GET', '/inventory/in-stock')).body.data

before(async () => {
  server = app.listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  base = `http://127.0.0.1:${server.address().port}/api/v1`
  const login = await call('POST', '/auth/login', { email: 'admin@visioncamera.com', password: 'admin@123' }, null)
  token = login.body.data.token
})

after(() => server.close())

test('rejects a scan without login', async () => {
  assert.equal((await call('POST', '/inventory/in-stock/scan', { code: label() }, null)).status, 401)
})

test('adds a new product from an app label', async () => {
  const result = await scan(label({ serial: 'A-1', partCode: 'A', qty: 2 }))
  assert.equal(result.status, 201)
  assert.equal(result.body.data.status, 'added')
  assert.equal(result.body.data.item.qty, 2)
  assert.equal(result.body.data.item.partName, 'Test Camera')
})

test('does not count the same label twice', async () => {
  await scan(label({ serial: 'B-1', partCode: 'B' }))
  assert.equal((await scan(label({ serial: 'B-1', partCode: 'B' }))).status, 409)
  assert.equal((await stock()).find((row) => row.partCode === 'B').qty, 1)
})

test('counts simultaneous scans of one label once', async () => {
  const results = await Promise.all([1, 2, 3].map(() => scan(label({ serial: 'B-2', partCode: 'B2' }))))
  assert.deepEqual(results.map((r) => r.status).sort(), [201, 409, 409])
})

test('adds quantity to the existing row for another unit of the same product', async () => {
  await scan(label({ serial: 'C-1', partCode: 'C' }))
  await scan(label({ serial: 'C-2', partCode: 'C' }))
  const rows = (await stock()).filter((row) => row.partCode === 'C')
  assert.equal(rows.length, 1)
  assert.equal(rows[0].qty, 2)
})

test('keeps a sold label blocked, but frees labels when the stock row is deleted', async () => {
  const sold = (await scan(label({ serial: 'D-1', partCode: 'D' }))).body.data.item
  await call('POST', `/inventory/in-stock/${sold.id}/sell`, { clientName: 'X', sellerName: 'Y', qty: 1 })
  assert.equal((await scan(label({ serial: 'D-1', partCode: 'D' }))).status, 409)

  const deleted = (await scan(label({ serial: 'E-1', partCode: 'E' }))).body.data.item
  await call('DELETE', `/inventory/in-stock/${deleted.id}`)
  assert.equal((await scan(label({ serial: 'E-1', partCode: 'E' }))).status, 201)
})

test('asks for details when the code is unknown', async () => {
  const result = await scan('  8901234567890 ')
  assert.equal(result.status, 200)
  assert.deepEqual(result.body.data, { status: 'needs_details', code: '8901234567890', match: null })
})

test('returns the matching row for a known supplier code without changing stock', async () => {
  await call('POST', '/inventory/in-stock', { partName: 'Lens', partCode: 'SUP-9', supplierName: 'Guru', qty: 4 })
  const result = await scan('SUP-9')
  assert.equal(result.body.data.match.qty, 4)
  assert.equal((await stock()).find((row) => row.partCode === 'SUP-9').qty, 4)
})

test('does not guess when several products share a code', async () => {
  assert.equal((await scan('MP001203')).body.data.match, null)
})

test('rejects empty, oversized and invalid labels', async () => {
  for (const code of ['', '   ', 'x'.repeat(2001), { a: 1 }, label({ partName: '' }), label({ qty: 0 }), label({ qty: 1.5 }), label({ serial: null }), label({ partName: { x: 1 } })]) {
    assert.equal((await scan(code)).status, 400, JSON.stringify(code).slice(0, 60))
  }
})
