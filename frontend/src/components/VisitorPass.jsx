import React from "react";
import QRCodeDisplay from "./QRCodeDisplay";

function VisitorPass({ visitor }) {
  if (!visitor) {
    return null;
  }

  return (
    <div className="visitor-pass">
      <h2>Digital Visitor Pass</h2>

      <div className="pass-card">
        <h3>SECURESPHERE</h3>
        <p>VISITOR ENTRY PASS</p>

        <hr />

        <p>
          <strong>Visitor Name:</strong> {visitor.name}
        </p>

        <p>
          <strong>Phone:</strong> {visitor.phone}
        </p>

        <p>
          <strong>Purpose:</strong> {visitor.purpose}
        </p>

        <p>
          <strong>Person to Meet:</strong>{" "}
          {visitor.personToMeet || "Not specified"}
        </p>

        <p>
          <strong>Visit Date:</strong> {visitor.visitDate}
        </p>

        <p>
          <strong>Pass ID:</strong> {visitor.id}
        </p>

        <p>
          <strong>Status:</strong> {visitor.status}
        </p>

        <hr />

        <div className="pass-qr">
          <h3>Visitor QR Code</h3>
          <QRCodeDisplay value={visitor.id} />
        </div>

        <hr />

        <p>Thank you for registering!</p>
        <p>SECURESPHERE - Smart Visitor Management</p>
      </div>
    </div>
  );
}

export default VisitorPass;