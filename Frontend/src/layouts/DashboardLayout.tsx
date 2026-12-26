import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  Car,
  Compass,
  History,
  User as UserIcon,
  Shield,
  Users,
  BarChart3,
  LogOut,
  Menu,
  X,
  PlusCircle,
  Radio,
  CheckCircle2,
  FileCheck,
  ChevronRight,
  FolderKanban,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { ThemeToggle } from '../components/ui/ThemeToggle';

export const DashboardLayout: React.FC = () => {
  const { user, activeRole, setActiveRole, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const openLogoutModal = () => setLogoutModalOpen(true);
  const closeLogoutModal = () => setLogoutModalOpen(false);

  const passengerLinks = [
    { label: 'Overview', to: '/passenger', icon: Compass },
    { label: 'Book a Ride', to: '/book', icon: PlusCircle },
    { label: 'Ride History', to: '/passenger/history', icon: History },
    { label: 'Profile & Security', to: '/profile', icon: UserIcon },
  ];

  const driverLinks = [
    { label: 'Driver Portal', to: '/driver', icon: Compass },
    { label: 'Live Requests', to: '/driver/requests', icon: Radio },
    {
      label: 'Availability & GPS',
      to: '/driver/availability',
      icon: CheckCircle2,
    },
    { label: 'My Vehicles', to: '/driver/vehicles', icon: Car },
    { label: 'Ride History', to: '/driver/history', icon: History },
    { label: 'Verification Status', to: '/driver/onboarding', icon: FileCheck },
    { label: 'Profile & Security', to: '/profile', icon: UserIcon },
  ];

  const adminLinks = [
    { label: 'Admin Analytics', to: '/admin', icon: BarChart3 },
    { label: 'Driver Verification Queue', to: '/admin/drivers', icon: Shield },
    { label: 'User Directory', to: '/admin/users', icon: Users },
    { label: 'All Platform Rides', to: '/admin/rides', icon: FolderKanban },
    { label: 'Profile & Security', to: '/profile', icon: UserIcon },
  ];

  const navLinks =
    activeRole === 'ADMIN'
      ? adminLinks
      : activeRole === 'DRIVER'
        ? driverLinks
        : passengerLinks;

  return (
    <div
      className="dashboard-shell min-h-screen flex flex-col lg:flex-row bg-canvas"
    >
      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        id="dashboard-sidebar"
        className={`theme-dark fixed inset-y-0 left-0 z-50 w-72 bg-slate-950 text-slate-300 flex flex-col overflow-hidden border-r border-slate-900 transition-[width,transform] duration-200 motion-reduce:transition-none lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:static lg:shrink-0 ${sidebarCollapsed ? 'lg:w-20' : 'lg:w-72'}`}
      >
        {/* Brand Header */}
        <div className={`h-20 px-6 flex items-center justify-between border-b border-slate-800 ${sidebarCollapsed ? 'lg:px-0 lg:justify-center' : ''}`}>
          <Link to="/" aria-label="RideLink home" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-electric-500 flex items-center justify-center text-charcoal-950 font-bold shadow-limeGlow">
              <Car className="w-5 h-5 text-charcoal-950 stroke-current stroke-[2.2]" />
            </div>
            <div className={`flex items-baseline ${sidebarCollapsed ? 'lg:hidden' : ''}`}>
              <span className="text-xl font-extrabold text-white">Ride</span>
              <span className="text-xl font-extrabold text-electric-500">
                Link
              </span>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-muted-foreground hover:text-white"
            aria-label="Close sidebar"
            aria-controls="dashboard-sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Switcher if multi-role */}
        {user?.roles && user.roles.length > 1 && (
          <div className={`px-6 py-4 border-b border-slate-800/80 bg-slate-900/60 ${sidebarCollapsed ? 'lg:px-3' : ''}`}>
            <p className={`text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 ${sidebarCollapsed ? 'lg:sr-only' : ''}`}>
              Active Context
            </p>
            <div className={`grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 ${sidebarCollapsed ? 'lg:grid-cols-1' : ''}`}>
              {user.roles.map((role) => {
                const RoleIcon = role === 'ADMIN' ? Shield : role === 'DRIVER' ? Car : UserIcon;
                const roleLabel = role === 'ADMIN' ? 'Admin' : role === 'DRIVER' ? 'Driver' : 'Rider';
                return (
                  <button
                    key={role}
                    type="button"
                    aria-label={`Switch to ${roleLabel} dashboard`}
                    aria-pressed={activeRole === role}
                    title={`Switch to ${roleLabel} dashboard`}
                    onClick={() => {
                      setActiveRole(role);
                      if (role === 'ADMIN') navigate('/admin');
                      else if (role === 'DRIVER') navigate('/driver');
                      else navigate('/passenger');
                      setSidebarOpen(false);
                    }}
                    className={`flex items-center justify-center text-[11px] font-bold py-1.5 rounded-lg transition-shadow ${
                      activeRole === role
                        ? 'bg-electric-500 text-charcoal-950 shadow-xs'
                        : 'text-muted-foreground hover:text-white'
                    }`}
                  >
                    {sidebarCollapsed && <RoleIcon className="hidden lg:block w-4 h-4" />}
                    <span className={sidebarCollapsed ? 'lg:sr-only' : ''}>{roleLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Navigation items */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto overflow-x-hidden">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                title={item.label}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${sidebarCollapsed ? 'lg:justify-center lg:px-0' : ''} ${
                  isActive
                    ? 'bg-slate-800 text-white font-semibold shadow-xs'
                    : 'text-muted-foreground hover:bg-slate-900 hover:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive
                        ? 'text-electric-500 stroke-[2.2]'
                        : 'text-slate-200'
                    }`}
                  />
                  <span className={sidebarCollapsed ? 'lg:sr-only' : ''}>{item.label}</span>
                </div>
                {isActive && (
                  <ChevronRight className={`w-4 h-4 text-electric-500 ${sidebarCollapsed ? 'lg:hidden' : ''}`} />
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Card & Logout */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-900/40">
          <div className={`flex items-center justify-between ${sidebarCollapsed ? 'lg:justify-center' : ''}`}>
            <div className="flex items-center gap-3 min-w-0">
              <div title={user?.name} className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-white font-bold shrink-0">
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <div className={`min-w-0 ${sidebarCollapsed ? 'lg:hidden' : ''}`}>
                <p className="text-xs font-bold text-white truncate">
                  {user?.name}
                </p>
                <p className="text-[11px] text-muted-foreground truncate">
                  {user?.email}
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <Modal
        isOpen={logoutModalOpen}
        onClose={closeLogoutModal}
        title="Sign out of your account?"
        description="You’ll be signed out of your dashboard and returned to the login screen."
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={closeLogoutModal}>
              Stay Signed In
            </Button>
            <Button
              variant="accent"
              size="sm"
              className="shadow-limeGlow"
              onClick={async () => {
                closeLogoutModal();
                await handleLogout();
              }}
            >
              Sign Out
            </Button>
          </>
        }
      ></Modal>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="dashboard-header h-16 sm:h-20 bg-surface border-b border-line/80 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-secondary hover:bg-muted"
              aria-label="Open sidebar"
              aria-controls="dashboard-sidebar"
              aria-expanded={sidebarOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
              className="hidden lg:inline-flex items-center justify-center p-2.5 rounded-xl border border-line text-heading hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!sidebarCollapsed}
              aria-controls="dashboard-sidebar"
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {sidebarCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
            </button>
            <div className="flex items-center gap-2">
              <Badge status={activeRole || 'PASSENGER'} size="sm" />
              <span className="hidden sm:inline text-xs text-secondary">|</span>
              <span className="hidden sm:inline text-xs font-semibold text-heading">
                {activeRole === 'ADMIN'
                  ? 'Platform Administration & Oversight'
                  : activeRole === 'DRIVER'
                    ? 'Driver Workspace & Ride Dispatch'
                    : 'Passenger Portal & Bookings'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link to="/book">
              <Button
                variant="accent"
                size="sm"
                leftIcon={<PlusCircle className="w-4 h-4" />}
              >
                Book a Ride
              </Button>
            </Link>
            <button
              onClick={openLogoutModal}
              className="p-2.5 rounded-xl text-secondary hover:text-danger-foreground hover:bg-danger-surface border border-line bg-surface transition-colors"
              title="Sign out"
              aria-label="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="dashboard-main flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
