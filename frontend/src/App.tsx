import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
// import SuperAdminDashboard from "./pages/SuperAdminDashboard"; 
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import type { JSX } from "react";
import Dashboard from "./pages/Dashboard";
import DashboardLogin from "./pages/DashboardLogin";



function ProtectedRoute({ roleRequired, children }: { roleRequired: string; children: JSX.Element }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  if (!token || role !== roleRequired) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<DashboardLogin />} />

        <Route
          path="/superadmin"
          element={
            <ProtectedRoute roleRequired="superadmin">
              <SuperAdminDashboard />
            </ProtectedRoute>
          }
        />
<Route
  path="/dashboard"
  element={
    <ProtectedRoute roleRequired={localStorage.getItem("role") || ""}>
      <Dashboard  />
    </ProtectedRoute>
  }
/>
        <Route
          path="/admin"
          element={
            <ProtectedRoute roleRequired="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user"
          element={
            <ProtectedRoute roleRequired="user">
              <UserDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
