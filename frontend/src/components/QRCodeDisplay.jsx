import React from "react";
import { QRCodeSVG } from "qrcode.react";

function QRCodeDisplay({ value }) {
  if (!value) {
    return <p>QR Code unavailable</p>;
  }

  return (
    <div className="qr-code-display">
      <QRCodeSVG
        value={String(value)}
        size={180}
        level="H"
        includeMargin={true}
      />
      <p>Scan this QR code to verify visitor pass</p>
    </div>
  );
}

export default QRCodeDisplay;