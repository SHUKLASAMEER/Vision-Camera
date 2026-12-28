import { isLowStock, sumQty } from '../../../shared/models/stockLevel.model.js'

export function getStockStats(items) {
  const lowCount = items.filter(isLowStock).length
  return [
    { label: 'Products', value: items.length },
    { label: 'Units', value: sumQty(items) },
    { label: 'Low stock', value: lowCount, isAlert: lowCount > 0 },
  ]
}

export function getSoldStats(items) {
  const clientNames = items.map((item) => item.clientName?.trim().toLowerCase()).filter(Boolean)
  const attentionCount = items.filter((item) => item.condition === 'Not Good').length
  return [
    { label: 'Units sold', value: sumQty(items) },
    { label: 'Clients', value: new Set(clientNames).size },
    { label: 'Not good', value: attentionCount, isAlert: attentionCount > 0 },
  ]
}
