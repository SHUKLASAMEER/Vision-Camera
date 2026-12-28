const { execute } = require('../db/pool')

async function has(serial) {
  const rows = await execute('SELECT 1 FROM scanned_labels WHERE serial = ?', [serial])
  return rows.length > 0
}

async function add(serial, inStockId) {
  await execute('INSERT INTO scanned_labels (serial, in_stock_id) VALUES (?, ?)', [serial, inStockId])
}

async function removeByInStockId(inStockId) {
  await execute('DELETE FROM scanned_labels WHERE in_stock_id = ?', [inStockId])
}

module.exports = { has, add, removeByInStockId }
