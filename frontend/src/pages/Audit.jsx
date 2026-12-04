import React, { useState } from 'react';
import './Audit.css';

const records = [
  { id: 'AUD-1001', personId: 'VIS-2041', person: 'Rahul Sharma', company: 'TechNova Solutions', action: 'Visitor check-in', user: 'Admin User', module: 'Visitor', date: '04 Dec 2026, 09:15 AM', status: 'Success' },
  { id: 'AUD-1002', personId: 'EMP-1025', person: 'Priya Nair', company: 'Global Systems Ltd.', action: 'Asset movement', user: 'Security Officer', module: 'Asset', date: '04 Dec 2026, 09:42 AM', status: 'Pending' },
  { id: 'AUD-1003', personId: 'EMP-1088', person: 'Arjun Mehta', company: 'SecureTech Pvt. Ltd.', action: 'Equipment checkout', user: 'Admin User', module: 'Asset', date: '04 Dec 2026, 10:05 AM', status: 'Success' },
  { id: 'AUD-1004', personId: 'VIS-2056', person: 'Sneha Reddy', company: 'Innovate Digital', action: 'Visitor pass issued', user: 'Receptionist', module: 'Visitor', date: '04 Dec 2026, 10:30 AM', status: 'Success' },
  { id: 'AUD-1005', personId: 'EMP-1102', person: 'Karan Patel', company: 'TechNova Solutions', action: 'Compliance record updated', user: 'Admin User', module: 'Compliance', date: '04 Dec 2026, 11:10 AM', status: 'Success' },
  { id: 'AUD-1006', personId: 'EMP-1140', person: 'Meera Iyer', company: 'Global Systems Ltd.', action: 'Overdue equipment alert', user: 'System', module: 'Asset', date: '04 Dec 2026, 11:45 AM', status: 'Attention' },
  { id: 'AUD-1007', personId: 'VIS-2082', person: 'Vikram Rao', company: 'SecureTech Pvt. Ltd.', action: 'Asset exit verified', user: 'Security Officer', module: 'Asset', date: '04 Dec 2026, 12:20 PM', status: 'Success' },
];

function Audit() {
  const [search, setSearch] = useState('');
  const [module, setModule] = useState('All Modules');
  const [status, setStatus] = useState('All Status');

  const filtered = records.filter((record) => {
    const matchesSearch = Object.values(record).join(' ').toLowerCase().includes(search.toLowerCase());
    const matchesModule = module === 'All Modules' || record.module === module;
    const matchesStatus = status === 'All Status' || record.status === status;
    return matchesSearch && matchesModule && matchesStatus;
  });

  const exportCSV = () => {
    const headers = ['Activity ID', 'Person ID', 'Person Name', 'Company Name', 'Action', 'Performed By', 'Module', 'Date', 'Status'];
    const rows = filtered.map((r) => [
      r.id, r.personId, r.person, r.company, r.action, r.user, r.module, r.date, r.status
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'securesphere-audit-history.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="audit-page">
      <header className="audit-header">
        <div>
          <span className="audit-eyebrow">SECURITY MANAGEMENT</span>
          <h1>Audit History</h1>
          <p>Track people, companies and activities across SecureSphere.</p>
        </div>
        <button className="audit-export" onClick={exportCSV}>↓ Export CSV</button>
      </header>

      <section className="audit-stats">
        <article><span>Total Activities</span><strong>1,284</strong><small>Recorded activities</small></article>
        <article><span>Successful</span><strong>1,196</strong><small>Completed actions</small></article>
        <article><span>Pending</span><strong>64</strong><small>Awaiting review</small></article>
        <article><span>Attention Required</span><strong>24</strong><small>Needs investigation</small></article>
      </section>

      <section className="audit-content">
        <div className="audit-toolbar">
          <div>
            <h2>Activity Log</h2>
            <p>Person and company activity records</p>
          </div>
          <span className="audit-record-count">{filtered.length} records</span>
        </div>

        <div className="audit-filters">
          <input
            type="search"
            placeholder="Search person, ID, company or action..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={module} onChange={(e) => setModule(e.target.value)}>
            <option>All Modules</option>
            <option>Visitor</option>
            <option>Asset</option>
            <option>Compliance</option>
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>All Status</option>
            <option>Success</option>
            <option>Pending</option>
            <option>Attention</option>
          </select>
        </div>

        <div className="audit-table-wrap">
          <table className="audit-table">
            <thead>
              <tr>
                <th>ACTIVITY ID</th>
                <th>PERSON ID</th>
                <th>PERSON NAME</th>
                <th>COMPANY NAME</th>
                <th>ACTION</th>
                <th>PERFORMED BY</th>
                <th>DATE & TIME</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? filtered.map((record) => (
                <tr key={record.id}>
                  <td className="audit-id">{record.id}</td>
                  <td>{record.personId}</td>
                  <td><strong>{record.person}</strong></td>
                  <td>{record.company}</td>
                  <td>{record.action}</td>
                  <td>{record.user}</td>
                  <td>{record.date}</td>
                  <td><span className={`audit-status ${record.status.toLowerCase()}`}>{record.status}</span></td>
                </tr>
              )) : (
                <tr><td colSpan="8" className="audit-empty">No matching activities found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="audit-footer">
          <span>Showing {filtered.length} of {records.length} sample records</span>
          <span>SecureSphere · Audit Monitoring</span>
        </div>
      </section>
    </div>
  );
}

export default Audit;