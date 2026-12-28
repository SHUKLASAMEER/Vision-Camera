function formatDevicesInstalled(assignedDevices) {
  if (!assignedDevices || !assignedDevices.length) return 'No devices assigned yet.'
  return assignedDevices.map((device) => `${device.deviceName} - ${device.qty}`).join(', ')
}

function createClient({
  id,
  assignTo,
  clientName,
  phone,
  location,
  companyName,
  assignedDevices = [],
  extraFields = {},
  createdAt,
  updatedAt,
}) {
  const now = new Date().toISOString()
  return {
    id,
    assignTo,
    clientName,
    phone,
    location,
    companyName,
    assignedDevices,
    extraFields,
    devicesInstalled: formatDevicesInstalled(assignedDevices),
    createdAt: createdAt ?? now,
    updatedAt: updatedAt ?? now,
  }
}

module.exports = { createClient, formatDevicesInstalled }
