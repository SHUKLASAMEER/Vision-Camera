// Builds deduped { value, label, keywords } options for SearchableSelect out
// of a list of records — e.g. toSearchableOptions(rows, 'partName', ['partCode'])
// lets a "Part Name" dropdown also be searched by part code.
export function toSearchableOptions(rows, valueKey, extraKeywordKeys = []) {
  const seen = new Map()
  ;(rows ?? []).forEach((row) => {
    const value = row?.[valueKey]
    if (value === undefined || value === null || value === '' || seen.has(value)) return
    const keywords = [value, ...extraKeywordKeys.map((key) => row[key])].filter(Boolean).join(' ')
    seen.set(value, { value, label: String(value), keywords })
  })
  return [...seen.values()]
}
