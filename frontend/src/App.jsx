import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import useStore from './store/useStore';

import Login from './student/pages/Login';
import AdminLogin from './admin/pages/AdminLogin';
import PortalSelection from './pages/PortalSelection';
import DashboardLayout from './student/layouts/DashboardLayout';
import Dashboard from './student/pages/Dashboard';
import Attendance from './student/pages/Attendance';
import Exams from './student/pages/Exams';
import Profile from './student/pages/Profile';
import Fees from './student/pages/Fees';

import AdminDashboard from './admin/pages/AdminDashboard';
import StudentList from './admin/pages/StudentList';
import StudentProfile from './admin/pages/StudentProfile';
import AdminTimetable from './admin/pages/Timetable';
import StudentTimetable from './student/pages/Timetable';
import Messaging from './admin/pages/Messaging';
import Broadcast from './admin/pages/Broadcast';
import Settings from './admin/pages/Settings';
import AddNotification from './admin/pages/AddNotification';

import SuperAdminLogin from './superadmin/pages/SuperAdminLogin';
import SuperAdminLayout from './superadmin/layouts/SuperAdminLayout';
import AdminManagement from './superadmin/pages/AdminManagement';
import AdminActivity from './superadmin/pages/AdminActivity';

const ProtectedRoute = ({ children, role }) => {
  const { isAuthenticated, role: userRole } = useStore();
  if (!isAuthenticated) return <Navigate to="/" />;
  if (role && userRole !== role) return <Navigate to="/" />;
  return children;
};

function App() {
  const { isDarkMode } = useStore();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<PortalSelection />} />
        <Route path="/student-login" element={<Login />} />
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Student Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute role="student">
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="exams" element={<Exams />} />
          <Route path="timetable" element={<StudentTimetable />} />
          <Route path="fees" element={<Fees />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/students" element={<ProtectedRoute role="admin"><StudentList /></ProtectedRoute>} />
        <Route path="/admin/students/:id" element={<ProtectedRoute role="admin"><StudentProfile /></ProtectedRoute>} />

        <Route path="/admin/timetable" element={<ProtectedRoute role="admin"><AdminTimetable /></ProtectedRoute>} />
        <Route path="/admin/messaging" element={<ProtectedRoute role="admin"><Messaging /></ProtectedRoute>} />
        <Route path="/admin/broadcast" element={<ProtectedRoute role="admin"><Broadcast /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute role="admin"><Settings /></ProtectedRoute>} />
        <Route path="/admin/notifications/add" element={<ProtectedRoute role="admin"><AddNotification /></ProtectedRoute>} />

        <Route path="/admin" element={<Navigate to="/admin/dashboard" />} />

        {/* Super Admin Routes (hidden, URL-only access) */}
        <Route path="/secure-control/login" element={<SuperAdminLogin />} />
        <Route path="/secure-control/dashboard" element={
          <ProtectedRoute role="superadmin">
            <SuperAdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<AdminManagement />} />
          <Route path="activity" element={<AdminActivity />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
