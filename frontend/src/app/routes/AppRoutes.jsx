import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from '@/app/routes/ProtectedRoute'
import DashboardLayout from '@/shared/layouts/DashboardLayout'
import LoginView from '@/modules/auth/views/LoginView'
import DashboardView from '@/modules/dashboard/views/DashboardView'
import InStockView from '@/modules/inventory/views/InStockView'
import SoldView from '@/modules/inventory/views/SoldView'
import EmployeeView from '@/modules/employee/views/EmployeeView'
import AddClientView from '@/modules/client/views/AddClientView'
import ViewClientView from '@/modules/client/views/ViewClientView'
import { ROLE_HOME } from '@/modules/auth/models/auth.model'
import { ROLE_KEYS } from '@/shared/models/role.model'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginView />} />

      <Route element={<ProtectedRoute allowedRoles={[ROLE_KEYS.ADMIN]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<DashboardView />} />
          <Route path="/employee" element={<EmployeeView />} />
          <Route path="/inventory/in-stock" element={<InStockView />} />
          <Route path="/inventory/sold" element={<SoldView />} />
          <Route path="/client/add" element={<AddClientView />} />
          <Route path="/client/view" element={<ViewClientView />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[ROLE_KEYS.SUBADMIN]} />}>
        {/* Sub Admin has no Dashboard — bounce these to their first allowed page. */}
        <Route
          path="/subadmin"
          element={<Navigate to={ROLE_HOME[ROLE_KEYS.SUBADMIN]} replace />}
        />
        <Route
          path="/subadmin/dashboard"
          element={<Navigate to={ROLE_HOME[ROLE_KEYS.SUBADMIN]} replace />}
        />
        <Route element={<DashboardLayout />}>
          <Route path="/subadmin/inventory/in-stock" element={<InStockView />} />
          <Route path="/subadmin/inventory/sold" element={<SoldView />} />
          <Route path="/subadmin/client/add" element={<AddClientView />} />
          <Route path="/subadmin/client/view" element={<ViewClientView />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
