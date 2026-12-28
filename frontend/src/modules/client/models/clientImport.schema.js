import { createImportSchema } from '../../../shared/models/importRows.model.js'

export const CLIENT_IMPORT_SCHEMA = createImportSchema({
  title: 'Import Clients',
  noun: 'client',
  endpoint: '/clients/import',
  updatedText: 'updated',
  note: 'A client already saved with the same name and company is updated. Devices are only recorded here, in-stock quantities do not change.',
  identityFields: ['clientName', 'companyName'],
  anchorField: 'phone',
  fields: {
    clientName: {
      label: 'Client Name', required: true, width: 'min-w-36', sample: 'Gurunath',
      aliases: ['client', 'customer', 'customername', 'name', 'contactperson', 'contactname'],
    },
    companyName: {
      label: 'Company Name', required: true, width: 'min-w-44', sample: 'Mould Machinery Pvt Ltd',
      aliases: ['company', 'firm', 'firmname', 'organisation', 'organization', 'party', 'partyname'],
    },
    phone: {
      label: 'Phone', required: true, width: 'min-w-32', sample: '91235 06899',
      aliases: ['phoneno', 'phonenumber', 'clientphoneno', 'mobile', 'mobileno', 'mobilenumber', 'contact', 'contactno', 'contactnumber'],
    },
    location: {
      label: 'Location', required: true, width: 'min-w-44', sample: 'Makarba, Ahmedabad',
      aliases: ['clientlocation', 'address', 'city', 'site'],
    },
    assignTo: {
      label: 'Assign To', required: true, width: 'min-w-32', sample: 'Vivek',
      aliases: ['assign', 'assignedto', 'employee', 'employeename', 'salesperson', 'engineer'],
    },
    assignedDevices: {
      label: 'Devices', type: 'devices', isOptional: true, width: 'min-w-56', sample: 'Vision Camera - 2, IR Light - 1',
      aliases: ['device', 'deviceown', 'devicesinstalled', 'deviceinstalled', 'assigneddevices'],
    },
  },
})
