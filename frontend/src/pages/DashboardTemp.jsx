import './AdminDashboard.css';

const stats = [
  { title: 'Total Visitors Today', value: '48', detail: '+12% from yesterday', icon: '♙', color: 'teal' },
  { title: 'Visitors Inside', value: '16', detail: 'Currently on campus', icon: '◎', color: 'blue' },
  { title: 'Registered Assets', value: '245', detail: 'Across all departments', icon: '▣', color: 'purple' },
  { title: 'Assets Outside', value: '12', detail: 'Movement records active', icon: '⇧', color: 'orange' },
  { title: 'Equipment Checked Out', value: '9', detail: 'Laboratory equipment', icon: '⚙', color: 'teal' },
  { title: 'Pending Approvals', value: '8', detail: 'Requires attention', icon: '◷', color: 'red' },
];

const activities = [
  { name: 'Arjun Mehta', action: 'Visitor checked in', module: 'Visitor', time: '10:42 AM', status: 'Completed' },
  { name: 'Priya Sharma', action: 'Laptop movement requested', module: 'Asset', time: '10:18 AM', status: 'Pending' },
  { name: 'Rahul Verma', action: 'Oscilloscope checked out', module: 'Laboratory', time: '09:55 AM', status: 'Completed' },
  { name: 'Neha Kapoor', action: 'Visitor pass approved', module: 'Visitor', time: '09:30 AM', status: 'Approved' },
];

function AdminDashboard() {
  return (
    <div className="admin-layout">
      


      <main className="admin-main" id="dashboard">
        <header className="admin-topbar">
          <div>
            <p className="breadcrumb">SecureSphere / Overview</p>
            <h1>Administrator Dashboard</h1>
          </div>
          <div className="topbar-right">
            <span className="system-status"><i /> All systems operational</span>
            <button className="notification-button" aria-label="Notifications">♧</button>
            <div className="topbar-avatar">AD</div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <p>FRIDAY, DECEMBER 4, 2026</p>
            <h2>Welcome back, Administrator!</h2>
            <span>Here's what's happening across your campus today.</span>
          </div>
          <div className="banner-mark">S</div>
        </section>

        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Campus Overview</h2>
              <p>A real-time snapshot of your operations</p>
            </div>
            <span className="live-indicator"><i /> Live overview</span>
          </div>

          <div className="stats-grid">
            {stats.map((item) => (
              <article className="stat-card" key={item.title}>
                <div className={`stat-icon ${item.color}`}>{item.icon}</div>
                <p>{item.title}</p>
                <h3>{item.value}</h3>
                <span>{item.detail}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="dashboard-lower">
          <div className="activity-card">
            <div className="card-heading">
              <div>
                <h2>Recent Activity</h2>
                <p>Latest actions recorded across the platform</p>
              </div>
              <a href="#audit">View all</a>
            </div>

            <div className="activity-table-wrap">
              <table className="activity-table">
                <thead>
                  <tr>
                    <th>USER</th>
                    <th>ACTIVITY</th>
                    <th>MODULE</th>
                    <th>TIME</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {activities.map((item) => (
                    <tr key={`${item.name}-${item.time}`}>
                      <td>{item.name}</td>
                      <td>{item.action}</td>
                      <td>{item.module}</td>
                      <td>{item.time}</td>
                      <td>
                        <span className={`activity-status ${item.status.toLowerCase()}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="attention-card">
            <div className="card-heading">
              <div>
                <h2>Needs Attention</h2>
                <p>Items requiring administrator review</p>
              </div>
              <span className="attention-count">3</span>
            </div>

            <div className="attention-item">
              <span className="attention-symbol warning">!</span>
              <div>
                <strong>Pending approvals</strong>
                <p>8 requests are awaiting approval</p>
              </div>
            </div>
            <div className="attention-item">
              <span className="attention-symbol danger">⌛</span>
              <div>
                <strong>Overdue equipment</strong>
                <p>2 laboratory returns are overdue</p>
              </div>
            </div>
            <div className="attention-item">
              <span className="attention-symbol info">i</span>
              <div>
                <strong>Compliance review</strong>
                <p>1 record needs verification</p>
              </div>
            </div>
            <a className="compliance-link" href="#compliance">Open Compliance Centre →</a>
          </aside>
        </section>

        <footer className="admin-footer">
          SecureSphere · Smart Access. Complete Control.
          <span>Administrator workspace</span>
        </footer>
      </main>
    </div>
  );
}

export default AdminDashboard;