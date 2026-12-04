import React from "react";

function VisitorList({ visitors = [] }) {
  return (
    <div className="visitor-list">
      <h2>Registered Visitors</h2>

      {visitors.length === 0 ? (
        <p>No visitors registered yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Purpose</th>
              <th>Visit Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {visitors.map((visitor) => (
              <tr key={visitor.id}>
                <td>{visitor.name}</td>
                <td>{visitor.phone}</td>
                <td>{visitor.purpose}</td>
                <td>{visitor.visitDate}</td>
                <td>{visitor.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default VisitorList;