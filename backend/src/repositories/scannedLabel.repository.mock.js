// Serial of every QR label already added to stock -> the in-stock row it went
// into. In-memory only, like the other mock repositories.
let inStockIdBySerial = new Map()

function has(serial) {
  return inStockIdBySerial.has(serial)
}

function add(serial, inStockId) {
  inStockIdBySerial = new Map([...inStockIdBySerial, [serial, inStockId]])
}

function removeByInStockId(inStockId) {
  inStockIdBySerial = new Map(
    [...inStockIdBySerial].filter(([, linkedId]) => linkedId !== inStockId),
  )
}

module.exports = { has, add, removeByInStockId }
