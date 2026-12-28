import test from 'node:test'
import assert from 'node:assert/strict'
import { getSoldStats, getStockStats } from '../src/modules/inventory/models/inventoryStats.model.js'
import { getClientStats } from '../src/modules/client/models/clientStats.model.js'
import { getEmployeeStats } from '../src/modules/employee/models/employeeStats.model.js'

const toValues = (stats) => Object.fromEntries(stats.map(({ label, value }) => [label, value]))

test('stock stats count units and flag products with 3 or fewer left', () => {
  const stats = getStockStats([
    { qty: 100, status: 'In Stock' },
    { qty: '3', status: 'In Stock' },
    { qty: 50, status: 'Low Stock' },
  ])
  assert.deepEqual(toValues(stats), { Products: 3, Units: 153, 'Low stock': 2 })
  assert.equal(stats[2].isAlert, true)
})

test('sold stats count each client once, whatever the letter case', () => {
  const stats = getSoldStats([
    { qty: 2, clientName: 'Asha ', condition: 'Good' },
    { qty: 1, clientName: 'asha', condition: 'Not Good' },
    { qty: 1, clientName: '', condition: 'Good' },
  ])
  assert.deepEqual(toValues(stats), { 'Units sold': 4, Clients: 1, 'Not good': 1 })
})

test('client stats add up device quantities and tolerate missing devices', () => {
  const stats = getClientStats([
    { location: 'Surat', assignedDevices: [{ qty: 2 }, { qty: '5' }] },
    { location: 'surat' },
  ])
  assert.deepEqual(toValues(stats), { Clients: 2, Devices: 7, Locations: 1 })
})

test('stats are zero without alerts when there are no records', () => {
  assert.deepEqual(toValues(getEmployeeStats([])), { Employees: 0, Active: 0, Inactive: 0 })
  assert.equal(getStockStats([])[2].isAlert, false)
})
