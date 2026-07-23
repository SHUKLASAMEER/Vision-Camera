const { createClient } = require('../models/client.model')

const clients = [
  {
    assignTo: 'Vivek',
    clientName: 'Gurunath',
    phone: '+91 91235-06899',
    location: 'B,21 Makarba Ahmedabad, Gujart',
    companyName: 'Mould Machinery pvt ltd',
    assignedDevices: [
      { deviceName: 'Vision Camera Sensor', qty: 5 },
      { deviceName: 'Magnetic Stand', qty: 2 },
      { deviceName: 'Cable - Ethernate Cable', qty: 2 },
      { deviceName: 'Cable - RS-23 port', qty: 5 },
    ],
  },
].map((client, index) => createClient({ id: index + 1, ...client }))

module.exports = clients
