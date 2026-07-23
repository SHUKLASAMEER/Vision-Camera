export function toClientFormValues(client) {
  return {
    assignTo: client?.assignTo ?? '',
    clientName: client?.clientName ?? '',
    phone: client?.phone ?? '',
    location: client?.location ?? '',
    companyName: client?.companyName ?? '',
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
