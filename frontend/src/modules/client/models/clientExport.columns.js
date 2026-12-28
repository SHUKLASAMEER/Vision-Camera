// Titles match the import schema, so an exported file can be imported again.
export const CLIENT_EXPORT_COLUMNS = [
  { label: 'Client Name', key: 'clientName' },
  { label: 'Company Name', key: 'companyName' },
  { label: 'Phone', key: 'phone' },
  { label: 'Location', key: 'location' },
  { label: 'Assign To', key: 'assignTo' },
  {
    label: 'Devices',
    getValue: ({ assignedDevices }) =>
      assignedDevices.map(({ deviceName, qty }) => `${deviceName} - ${qty}`).join(', '),
  },
]
