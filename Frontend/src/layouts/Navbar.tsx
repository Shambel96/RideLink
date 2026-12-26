import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Shield,
  Menu,
  X,
  Car,
  User,
  LogOut,
  ChevronDown,
  LayoutDashboard,
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { ThemeToggle } from '../components/ui/ThemeToggle';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, activeRole, setActiveRole, logout } =
    useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const openLogoutModal = () => setLogoutModalOpen(true);
  const closeLogoutModal = () => setLogoutModalOpen(false);

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (activeRole === 'ADMIN') return '/admin';
    if (activeRole === 'DRIVER') return '/driver';
    return '/passenger';
  };

  return (
    <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-line/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-slate-950 flex items-center justify-center text-electric-500 shadow-sm group-hover:scale-105 transition-transform">
              <Car className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="flex items-baseline">
              <span className="text-xl font-extrabold tracking-tight text-heading">
                Ride
              </span>
              <span className="text-xl font-extrabold tracking-tight text-brand">
                Link
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-electric-500 ml-0.5" />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/book"
              className="text-sm font-semibold text-body hover:text-heading transition-colors"
            >
              Book a Ride
            </Link>
            <Link
              to="/driver/onboarding"
              className="text-sm font-semibold text-body hover:text-heading transition-colors"
            >
              Drive with Us
            </Link>
            <a
              href="#safety"
              className="text-sm font-semibold text-body hover:text-heading transition-colors flex items-center gap-1.5"
            >
              <Shield className="w-4 h-4 text-success-foreground" />
              Safety
            </a>
          </nav>

          {/* User Controls */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            {isAuthenticated && user ? (
              <div className="flex items-center gap-3">
                {/* Multi-role Switcher */}
                {user.roles && user.roles.length > 1 && (
                  <div className="flex items-center bg-muted rounded-xl p-1 border border-line text-xs">
                    {user.roles.map((role) => (
                      <button
                        key={role}
                        onClick={() => {
                          setActiveRole(role);
                          if (role === 'ADMIN') navigate('/admin');
                          else if (role === 'DRIVER') navigate('/driver');
                          else navigate('/passenger');
                        }}
                        className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                          activeRole === role
                            ? 'bg-surface text-heading shadow-xs'
                            : 'text-secondary hover:text-heading'
                        }`}
                      >
                        {role === 'ADMIN'
                          ? 'Admin'
                          : role === 'DRIVER'
                            ? 'Driver'
                            : 'Passenger'}
                      </button>
                    ))}
                  </div>
                )}

                {/* Dashboard button */}
                <Link to={getDashboardLink()}>
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<LayoutDashboard className="w-4 h-4" />}
                  >
                    Dashboard
                  </Button>
                </Link>

                {/* User Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 pl-3 pr-2 rounded-xl bg-canvas border border-line hover:bg-muted transition-colors"
                  >
                    <div className="text-left">
                      <p className="text-xs font-bold text-heading leading-tight">
                        {user.name}
                      </p>
                      <p className="text-[10px] text-secondary capitalize">
                        {activeRole?.toLowerCase()}
                      </p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-52 bg-surface rounded-2xl shadow-xl border border-divider py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="px-4 py-2 border-b border-divider">
                        <p className="text-xs font-semibold text-heading">
                          {user.email}
                        </p>
                        <Badge
                          status={activeRole || 'PASSENGER'}
                          size="sm"
                          className="mt-1"
                        />
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-body hover:bg-canvas"
                      >
                        <User className="w-4 h-4 text-muted-foreground" />
                        Profile Settings
                      </Link>
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          openLogoutModal();
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-danger-foreground hover:bg-danger-surface"
                      >
                        <LogOut className="w-4 h-4 text-danger-foreground" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="accent" size="sm">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-secondary hover:text-heading hover:bg-muted"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-line bg-surface px-4 pt-3 pb-6 space-y-3">
          <Link
            to="/book"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-base font-semibold text-heading hover:bg-canvas"
          >
            Book a Ride
          </Link>
          <Link
            to="/driver/onboarding"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-base font-semibold text-heading hover:bg-canvas"
          >
            Drive with Us
          </Link>

          {isAuthenticated && user ? (
            <div className="pt-3 border-t border-divider space-y-2">
              <div className="px-3 py-1">
                <p className="text-sm font-bold text-heading">{user.name}</p>
                <p className="text-xs text-secondary">{user.email}</p>
              </div>
              <Link
                to={getDashboardLink()}
                onClick={() => setMobileMenuOpen(false)}
                className="block"
              >
                <Button variant="secondary" className="w-full">
                  Go to Dashboard
                </Button>
              </Link>
              <Button
                variant="outline"
                className="w-full text-danger-foreground border-danger-line"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openLogoutModal();
                }}
              >
                Sign Out
              </Button>
            </div>
          ) : (
            <div className="pt-3 border-t border-divider">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block"
              >
                <Button variant="accent" className="w-full font-bold">
                  Sign In
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}

      <Modal
        isOpen={logoutModalOpen}
        onClose={closeLogoutModal}
        title="Sign out of your account?"
        description="You’ll be signed out of your current RideLink session and redirected to the login page."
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
    </header>
  );
};
