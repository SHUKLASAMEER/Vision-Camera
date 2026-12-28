const { createTableRepository } = require('../db/tableRepository')
const { createClient } = require('../models/client.model')

module.exports = createTableRepository({
  table: 'clients',
  create: createClient,
  columns: {
    assignTo: ['assign_to', 'text'],
    clientName: ['client_name', 'text'],
    phone: ['phone', 'text'],
    location: ['location', 'text'],
    companyName: ['company_name', 'text'],
    assignedDevices: ['assigned_devices', 'json'],
    extraFields: ['extra_fields', 'json'],
    createdAt: ['created_at', 'date'],
    updatedAt: ['updated_at', 'date'],
  },
})
