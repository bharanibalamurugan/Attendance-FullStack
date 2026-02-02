
import { DashboardLayout } from '@/app/components/layout/DashboardLayout';
import { UserHome } from '@/app/components/user/UserHome';
import { AttendanceCalendar } from '@/app/components/user/AttendanceCalendar';
import { LeaveManagement } from '@/app/components/user/LeaveManagement';
import { Settings } from '@/app/components/shared/Settings';
import { LayoutDashboard, Calendar, Briefcase, Settings as SettingsIcon } from 'lucide-react';
import { Routes, Route, Navigate } from 'react-router-dom';

export function UserDashboard({ user, onLogout }) {
  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/dashboard/attendance', label: 'Attendance', icon: Calendar },
    { path: '/dashboard/leave', label: 'Leave', icon: Briefcase },
    { path: '/dashboard/settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <DashboardLayout
      user={user}
      navItems={navItems}
      onLogout={onLogout}
    >
      <Routes>
        <Route path="/" element={<UserHome user={user} />} />
        <Route path="attendance" element={<AttendanceCalendar user={user} />} />
        <Route path="leave" element={<LeaveManagement user={user} />} />
        <Route path="settings" element={<Settings user={user} />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </DashboardLayout>
  );
}
