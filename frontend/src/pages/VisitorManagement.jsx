import React, { useState } from "react";
import VisitorForm from "../components/VisitorForm";
import VisitorList from "../components/VisitorList";
import VisitorPass from "../components/VisitorPass";

function VisitorManagement() {
  const [visitors, setVisitors] = useState([]);
  const [selectedVisitor, setSelectedVisitor] = useState(null);

  const handleRegister = (data) => {
    const newVisitor = {
      ...data,
      id: crypto.randomUUID(),
      status: "Pending"
    };

    setVisitors((prev) => [...prev, newVisitor]);
    setSelectedVisitor(newVisitor);
  };

  return (
    <div className="visitor-management">
      <h1>Visitor Management</h1>

      <VisitorForm onRegister={handleRegister} />

      {selectedVisitor && (
        <VisitorPass visitor={selectedVisitor} />
      )}

      <VisitorList visitors={visitors} />
    </div>
  );
}

export default VisitorManagement;