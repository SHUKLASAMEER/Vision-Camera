import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from '@/layouts/DashboardLayout'
import Dashboard from '@/pages/Dashboard/Dashboard'
import InStock from '@/pages/Inventory/InStock'
import Sold from '@/pages/Inventory/Sold'
import AddClient from '@/pages/Client/AddClient'
import ViewClient from '@/pages/Client/ViewClient'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/inventory/in-stock" element={<InStock />} />
        <Route path="/inventory/sold" element={<Sold />} />
        <Route path="/client/add" element={<AddClient />} />
        <Route path="/client/view" element={<ViewClient />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
