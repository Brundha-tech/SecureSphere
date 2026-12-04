import { NavLink, Outlet } from 'react-router-dom';
import './App.css';

function Layout() {
  return (
    <div className="app-layout">
      <aside className="app-sidebar">
        <h2>✓ SecureSphere</h2>
        <p className="menu-label">MAIN MENU</p>

        <nav>
          <NavLink to="/dashboard">▦ Dashboard</NavLink>
          <NavLink to="/compliance">✓ Compliance Centre</NavLink>
          <NavLink to="/audit">◷ Audit History</NavLink>
          <NavLink to="/settings">⚙ Settings</NavLink>
        </nav>

        <div className="sidebar-user">
          <strong>Admin User</strong>
          <small>Administrator</small>
        </div>
      </aside>

      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;