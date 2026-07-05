import { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { usePermissions } from '../auth/usePermissions';

const Layout = () => {
  const { user, logout } = useAuth();
  const permissions = usePermissions();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  // State for page transition animation
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState("fadeIn");

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'active-link' : '';

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle route transitions
  useEffect(() => {
    if (location !== displayLocation) setTransitionStage("fadeOut");
  }, [location, displayLocation]);

  return (
    <div className="layout">
      <nav className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo"></div>
          <h2>NexusCore</h2>
        </div>
        <ul>
          <li>
            <Link to="/dashboard" className={isActive('/dashboard')}>
              <span style={{ marginRight: '12px', fontSize: '1.2rem' }}>✦</span> Overview
            </Link>
          </li>
          
          {permissions.canManageUsers && (
            <li>
              <Link to="/admin/users" className={isActive('/admin/users')}>
                <span style={{ marginRight: '12px', fontSize: '1.2rem' }}>👥</span> Users
              </Link>
            </li>
          )}
          {permissions.canManageProducts && (
            <li>
              <Link to="/admin/products" className={isActive('/admin/products')}>
                <span style={{ marginRight: '12px', fontSize: '1.2rem' }}>📦</span> Products
              </Link>
            </li>
          )}

          <li>
            <Link to="/user/profile" className={isActive('/user/profile')}>
              <span style={{ marginRight: '12px', fontSize: '1.2rem' }}>👤</span> Profile
            </Link>
          </li>
          
          {permissions.canViewOrders && (
            <li>
              <Link to="/user/orders" className={isActive('/user/orders')}>
                <span style={{ marginRight: '12px', fontSize: '1.2rem' }}>🧾</span> Orders
              </Link>
            </li>
          )}
        </ul>
      </nav>
      <div className="main-content">
        <header className="header">
          <div className="header-search">
            <input type="text" placeholder="Search anything (Press '/' to focus)..." />
          </div>
          <div className="user-profile">
            <div className="user-info-text">
              <div className="user-name">{user?.name || 'Guest'}</div>
              <div className="user-role">{user?.role || 'User'}</div>
            </div>
            
            <div className="dropdown-container" ref={dropdownRef}>
              <div 
                className="avatar" 
                style={{ cursor: 'pointer' }}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              
              <div className={`dropdown-menu ${dropdownOpen ? 'show' : ''}`}>
                <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <strong style={{ color: '#fff', fontSize: '1.1rem' }}>{user?.name}</strong>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>{user?.sub || 'ID: 1234'}</div>
                </div>
                <Link to="/user/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>My Profile</Link>
                {permissions.canViewOrders && (
                  <Link to="/user/orders" className="dropdown-item" onClick={() => setDropdownOpen(false)}>My Orders</Link>
                )}
                <div className="dropdown-divider"></div>
                <div 
                  className="dropdown-item" 
                  style={{ color: 'var(--danger-color)', fontWeight: 600 }}
                  onClick={handleLogout}
                >
                  Log out session
                </div>
              </div>
            </div>
          </div>
        </header>
        
        <main 
          className={`content ${transitionStage}`}
          onAnimationEnd={() => {
            if (transitionStage === "fadeOut") {
              setTransitionStage("fadeIn");
              setDisplayLocation(location);
            }
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
