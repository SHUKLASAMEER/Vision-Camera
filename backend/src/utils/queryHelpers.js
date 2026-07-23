function applySearch(rows, fields, query) {
  if (!query) return rows
  const q = String(query).toLowerCase()
  return rows.filter((row) =>
    fields.some((field) => String(row[field] ?? '').toLowerCase().includes(q)),
  )
}

function applyFilters(rows, filters = {}) {
  const entries = Object.entries(filters).filter(
    ([, value]) => value !== undefined && value !== null && value !== '',
  )
  if (!entries.length) return rows
  return rows.filter((row) =>
    entries.every(([key, value]) => String(row[key] ?? '').toLowerCase() === String(value).toLowerCase()),
  )
}

function applySort(rows, sortBy, sortDir = 'asc') {
  if (!sortBy) return rows
  const dir = sortDir === 'desc' ? -1 : 1
  return [...rows].sort((a, b) => {
    const aVal = a[sortBy]
    const bVal = b[sortBy]
    if (aVal == null && bVal == null) return 0
    if (aVal == null) return -1 * dir
    if (bVal == null) return 1 * dir
    if (typeof aVal === 'number' && typeof bVal === 'number') return (aVal - bVal) * dir
    return String(aVal).localeCompare(String(bVal)) * dir
  })
}

module.exports = { applySearch, applyFilters, applySort }
