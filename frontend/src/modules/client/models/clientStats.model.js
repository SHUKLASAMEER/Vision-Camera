import { sumQty } from '../../../shared/models/stockLevel.model.js'

export function getClientStats(clients) {
  const locations = clients.map((client) => client.location?.trim().toLowerCase()).filter(Boolean)
  return [
    { label: 'Clients', value: clients.length },
    { label: 'Devices', value: sumQty(clients.flatMap((client) => client.assignedDevices ?? [])) },
    { label: 'Locations', value: new Set(locations).size },
  ]
}
