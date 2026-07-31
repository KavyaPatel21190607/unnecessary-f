import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BatteryCharging, Clock3, LayoutDashboard, LogOut, Map, MonitorSmartphone, Settings, User } from 'lucide-react';
import { useAuth } from '../state/AuthContext.jsx';
import { useLiveUpdates } from '../hooks/useLiveUpdates.js';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/map', label: 'Map', icon: Map },
  { to: '/devices', label: 'Devices', icon: MonitorSmartphone },
  { to: '/timeline', label: 'Timeline', icon: Clock3 },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/profile', label: 'Profile', icon: User }
];

export default function DashboardLayout() {
  useLiveUpdates();
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen lg:flex">
      <aside className="border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 lg:fixed lg:inset-y-0 lg:w-64 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between lg:block">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-guard text-white"><BatteryCharging className="h-5 w-5" /></div>
            <div>
              <h1 className="font-bold">SecureGuard</h1>
              <p className="text-xs text-slate-500">{user?.email}</p>
            </div>
          </div>
          <button className="lg:hidden" onClick={() => { logout(); navigate('/login'); }} aria-label="Logout"><LogOut /></button>
        </div>
        <nav className="mt-4 flex gap-2 overflow-x-auto lg:flex-col">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-teal-50 text-guard dark:bg-teal-950' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
              <Icon className="h-4 w-4" /> {label}
            </NavLink>
          ))}
        </nav>
        <button className="mt-6 hidden w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:flex" onClick={() => { logout(); navigate('/login'); }}>
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </aside>
      <main className="p-4 lg:ml-64 lg:min-h-screen lg:flex-1 lg:p-6">
        <Outlet />
      </main>
    </div>
  );
}
