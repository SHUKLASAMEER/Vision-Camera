export function toClientFormValues(client) {
  return {
    assignTo: client?.assignTo ?? '',
    clientName: client?.clientName ?? '',
    phone: client?.phone ?? '',
    location: client?.location ?? '',
    companyName: client?.companyName ?? '',
    extraFields: client?.extraFields ?? {},
  }
}

export function toClientPayload(values) {
  return { ...values }
}

export function toAssignedDevicesFormValues(client) {
  return client?.assignedDevices?.length
    ? client.assignedDevices.map((device) => ({
        deviceName: device.deviceName,
        qty: String(device.qty),
      }))
    : [{ deviceName: '', qty: '' }]
}

export function toAssignedDevicesPayload(rows) {
  return rows
    .filter((row) => row.deviceName && row.qty)
    .map((row) => ({ deviceName: row.deviceName, qty: Number(row.qty) }))
}

// Add Client's device rows reference real in-stock items by id (not typed
// names) — this is what the backend uses to deduct inventory atomically.
export function toDeviceSelectionsPayload(rows) {
  return rows
    .filter((row) => row.inStockItemId && row.qty)
    .map((row) => ({ inStockItemId: Number(row.inStockItemId), qty: Number(row.qty) }))
}
