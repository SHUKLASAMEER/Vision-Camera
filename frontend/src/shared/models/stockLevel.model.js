const LOW_STOCK_QTY_THRESHOLD = 3

export function isLowStock(item) {
  return item.status === 'Low Stock' || Number(item.qty || 0) <= LOW_STOCK_QTY_THRESHOLD
}

export function sumQty(items) {
  return items.reduce((sum, item) => sum + Number(item.qty || 0), 0)
}
