import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from '@/routes/ProtectedRoute'
import DashboardLayout from '@/layouts/DashboardLayout'
import Login from '@/pages/Auth/Login'
import Dashboard from '@/pages/Dashboard/Dashboard'
import InStock from '@/pages/Inventory/InStock'
import Sold from '@/pages/Inventory/Sold'
import AddClient from '@/pages/Client/AddClient'
import ViewClient from '@/pages/Client/ViewClient'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/inventory/in-stock" element={<InStock />} />
          <Route path="/inventory/sold" element={<Sold />} />
          <Route path="/client/add" element={<AddClient />} />
          <Route path="/client/view" element={<ViewClient />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['subadmin']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/subadmin" element={<Dashboard />} />
          <Route path="/subadmin/inventory/in-stock" element={<InStock />} />
          <Route path="/subadmin/inventory/sold" element={<Sold />} />
          <Route path="/subadmin/client/add" element={<AddClient />} />
          <Route path="/subadmin/client/view" element={<ViewClient />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
