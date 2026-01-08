import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiBell, FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import { notificationAPI } from '../api';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchUnreadCount = async () => {
      try {
        const response = await notificationAPI.getUnreadCount();
        setUnreadCount(response.data.data.count);
      } catch (error) {
        console.error('Failed to fetch unread count:', error);
      }
    };

    if (user) {
      fetchUnreadCount();
      const interval = setInterval(fetchUnreadCount, 30000); // Poll every 30s
      return () => clearInterval(interval);
    }
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navLinks = {
    admin: [
      { label: 'Dashboard', href: '/admin' },
      { label: 'Drives', href: '/admin/drives' },
      { label: 'Analytics', href: '/admin/analytics' },
    ],
    student: [
      { label: 'Dashboard', href: '/student' },
      { label: 'Drives', href: '/student/drives' },
      { label: 'Applications', href: '/student/applications' },
      { label: 'Profile', href: '/student/profile' },
      { label: 'Notifications', href: '/student/notifications' },
    ],
  };

  const links = user?.role === 'admin' ? navLinks.admin : navLinks.student;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/50 bg-white/80 backdrop-blur-xl shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-lg shadow-primary-500/30 group-hover:shadow-xl group-hover:shadow-primary-500/40 transition-all duration-200">
              <span className="text-lg font-bold text-white">LTP</span>
            </div>
            <span className="hidden sm:inline text-xl font-bold gradient-text">
              Placement Drive
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center space-x-1 sm:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="relative px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-200 hover:text-primary-600 hover:bg-slate-50 rounded-lg"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Notifications */}
            <Link
              to={`/${user?.role}/notifications`}
              className="relative inline-flex items-center justify-center h-10 w-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-all duration-200 group"
            >
              <FiBell size={20} className="group-hover:text-primary-600 transition-colors" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-red-500 to-red-600 text-xs font-bold text-white shadow-lg shadow-red-500/30 animate-pulse">
                  {unreadCount}
                </span>
              )}
            </Link>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="hidden sm:inline-flex items-center justify-center h-10 w-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-all duration-200 group"
              title="Logout"
            >
              <FiLogOut size={20} className="group-hover:text-primary-600 transition-colors" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex sm:hidden items-center justify-center h-10 w-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-all duration-200"
            >
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="animate-slide-up border-t border-slate-200/50 bg-white sm:hidden">
          <div className="space-y-1 px-4 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-4 py-2.5 text-slate-700 font-medium hover:bg-slate-50 transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => {
                handleLogout();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left rounded-lg px-4 py-2.5 text-slate-700 font-medium hover:bg-slate-50 transition-colors duration-200 flex items-center gap-2"
            >
              <FiLogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
