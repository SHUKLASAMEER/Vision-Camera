// Extra fields come from imported files: columns with no field of their own.

// Every extra field name used by these items, in the order first seen.
export function getExtraFieldNames(items) {
  return [...new Set(items.flatMap((item) => Object.keys(item.extraFields ?? {})))]
}

export function toExtraDetails(item) {
  return Object.entries(item?.extraFields ?? {}).map(([label, value]) => ({ label, value }))
}

export function toExtraColumns(names) {
  return names.map((name) => ({
    key: `extra:${name}`,
    label: name,
    render: (row) => row.extraFields?.[name],
  }))
}
