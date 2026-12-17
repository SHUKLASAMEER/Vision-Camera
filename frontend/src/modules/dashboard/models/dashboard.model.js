import { formatRelativeTime } from '@/shared/utils/dateTime'

const LOW_STOCK_QTY_THRESHOLD = 3

export function toStatViewModel(stat) {
  return {
    key: stat.key,
    label: stat.label,
    rawValue: Number(stat.value || 0),
    value: typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value,
  }
}

export function getActivityCategory(type = '') {
  if (type.startsWith('auth.')) return 'auth'
  if (type.startsWith('inventory.') || type.startsWith('sold.')) return 'inventory'
  if (type.startsWith('client.')) return 'client'
  if (type.startsWith('employee.')) return 'employee'
  return 'other'
}

export function toActivityViewModel(activity) {
  const name = activity.actorName ?? 'System'
  let action = activity.message ?? ''

  // Avoid duplicating the actor name when messages already begin with it (e.g. "Anjali Sharma logged in.").
  if (name && action.toLowerCase().startsWith(`${name.toLowerCase()} `)) {
    action = action.slice(name.length + 1)
  }

  return {
    id: activity.id,
    name,
    action,
    type: activity.type ?? '',
    category: getActivityCategory(activity.type),
    time: formatRelativeTime(activity.createdAt),
  }
}

export function buildInventoryInsights(inStockRows = []) {
  const normalized = inStockRows.map((item) => {
    const qty = Number(item.qty || 0)
    const isLow = item.status === 'Low Stock' || qty <= LOW_STOCK_QTY_THRESHOLD
    return {
      id: item.id,
      partName: item.partName ?? 'Unnamed Part',
      partCode: item.partCode ?? '',
      qty,
      isLow,
    }
  })

  const totalUnits = normalized.reduce((sum, item) => sum + item.qty, 0)
  const lowStockItems = normalized
    .filter((item) => item.isLow)
    .sort((a, b) => a.qty - b.qty)

  const maxQty = Math.max(1, ...normalized.map((item) => item.qty))
  const topItems = [...normalized]
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 5)
    .map((item) => ({
      ...item,
      percentOfPeak: Math.max(6, Math.round((item.qty / maxQty) * 100)),
    }))

  return {
    totalSkus: normalized.length,
    totalUnits,
    lowStockCount: lowStockItems.length,
    lowStockItems,
    topItems,
  }
}

export function buildDeploymentInsights(soldRows = [], clients = []) {
  let goodUnits = 0
  let attentionUnits = 0

  for (const row of soldRows) {
    const qty = Number(row.qty || 1)
    if (String(row.condition || '').toLowerCase() === 'good') {
      goodUnits += qty
    } else {
      attentionUnits += qty
    }
  }

  const clientSummaries = clients.slice(0, 4).map((client) => {
    const devices = Array.isArray(client.assignedDevices) ? client.assignedDevices : []
    const totalDevices = devices.reduce((sum, d) => sum + Number(d.qty || 0), 0)
    return {
      id: client.id,
      companyName: client.companyName || client.clientName,
      clientName: client.clientName,
      assignTo: client.assignTo || 'Unassigned',
      location: client.location || '',
      totalDevices,
      lineCount: devices.length,
    }
  })

  return {
    goodUnits,
    attentionUnits,
    totalDeployedRecords: soldRows.length,
    clientSummaries,
  }
}
