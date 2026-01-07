import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Layout.css';
import Logo from '../assets/Content.svg';

const Layout = () => {
  const { signOut, user } = useAuth();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/products', label: 'Products', icon: '☕' },
    { path: '/categories', label: 'Categories', icon: '📁' },
    { path: '/heroblocks', label: 'Heroblocks', icon: '🖼️' },
    { path: '/tabs', label: 'Tabs', icon: '📑' },
    { path: '/stories', label: 'Stories', icon: '📖' },
    { path: '/orders', label: 'Orders', icon: '📦' },
    { path: '/settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <img src={Logo} alt="Coffee Shop logo" />
            <span className="sidebar-title">Coffee Shop Admin</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-email">{user?.email}</div>
          </div>
          <button className="sign-out-button" onClick={signOut}>
            Sign Out
          </button>
        </div>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

