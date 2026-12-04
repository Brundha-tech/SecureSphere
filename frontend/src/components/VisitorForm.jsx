import React, { useState } from "react";

function VisitorForm({ onRegister }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    purpose: "",
    personToMeet: "",
    visitDate: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone ||
        !formData.purpose || !formData.visitDate) {
      alert("Please fill all required fields");
      return;
    }

    if (onRegister) {
      onRegister(formData);
    }

    alert("Visitor registered successfully!");

    setFormData({
      name: "",
      phone: "",
      email: "",
      purpose: "",
      personToMeet: "",
      visitDate: ""
    });
  };

  return (
    <div className="visitor-form">
      <h2>Visitor Registration</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Visitor Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="purpose"
          placeholder="Purpose of Visit"
          value={formData.purpose}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="personToMeet"
          placeholder="Person to Meet"
          value={formData.personToMeet}
          onChange={handleChange}
        />

        <label>Visit Date</label>
        <input
          type="date"
          name="visitDate"
          value={formData.visitDate}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Register Visitor
        </button>
      </form>
    </div>
  );
}

export default VisitorForm;