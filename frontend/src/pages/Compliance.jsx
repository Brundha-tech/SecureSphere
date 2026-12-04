import './Compliance.css';

const checks = [
  { name: 'Visitor Identity Verification', category: 'Visitor Management', status: 'Compliant', date: 'Today' },
  { name: 'Asset Movement Authorization', category: 'Asset Management', status: 'Pending Review', date: 'Today' },
  { name: 'Laboratory Equipment Inspection', category: 'Laboratory', status: 'Compliant', date: 'Yesterday' },
  { name: 'Access Log Verification', category: 'Security', status: 'Compliant', date: 'Yesterday' },
  { name: 'Equipment Return Records', category: 'Laboratory', status: 'Attention Required', date: 'Today' },
];

function Compliance() {
  return (
    <div className="compliance-page">
      <header className="compliance-header">
        <div>
          <span>SECURESPHERE / ADMINISTRATION</span>
          <h1>Compliance Centre</h1>
          <p>Monitor policies, security checks and operational compliance.</p>
        </div>
        <button onClick={() => window.print()}>Export Report ↓</button>
      </header>

      <section className="compliance-summary">
        <article><span>Overall Compliance</span><h2>94%</h2><small>Platform sample score</small></article>
        <article><span>Compliant Checks</span><h2>18</h2><small>Successfully verified</small></article>
        <article><span>Pending Reviews</span><h2>04</h2><small>Awaiting verification</small></article>
        <article><span>Attention Required</span><h2>02</h2><small>Needs administrator action</small></article>
      </section>

      <section className="compliance-content">
        <div className="compliance-title">
          <div>
            <h2>Compliance Checklist</h2>
            <p>Latest compliance monitoring records</p>
          </div>
          <span className="compliance-live">● Monitoring</span>
        </div>

        <div className="compliance-table-wrap">
          <table>
            <thead>
              <tr>
                <th>CHECK NAME</th>
                <th>MODULE</th>
                <th>LAST UPDATED</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {checks.map((check) => (
                <tr key={check.name}>
                  <td>{check.name}</td>
                  <td>{check.category}</td>
                  <td>{check.date}</td>
                  <td>
                    <span className={`compliance-status ${check.status.toLowerCase().replaceAll(' ', '-')}`}>
                      {check.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <p className="compliance-disclaimer">
        SecureSphere Compliance Centre · Demonstration data pending backend integration.
      </p>
    </div>
  );
}

export default Compliance;