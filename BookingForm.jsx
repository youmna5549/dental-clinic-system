import React, { useState } from "react";
import { db, auth } from "../firebase";
import { ref, push } from "firebase/database";
import { useAuthState } from "react-firebase-hooks/auth";

export default function BookingForm() {
  const [user] = useAuthState(auth);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await push(ref(db, "bookings"), {
        ...form,
        userId: user.uid,
        createdAt: new Date().toISOString(),
      });
      alert("✅ Booking saved successfully!");
      setForm({
        name: "",
        phone: "",
        email: "",
        service: "",
        date: "",
        time: "",
      });
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 420, marginTop: 20 }}>
      <input
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="phone"
        placeholder="Phone Number"
        value={form.phone}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
      />

      <select
        name="service"
        value={form.service}
        onChange={handleChange}
        required
      >
        <option value="">Select a Service</option>
        <option value="Cleaning">Teeth Cleaning</option>
        <option value="Braces">Braces</option>
        <option value="Implant">Dental Implant</option>
        <option value="Whitening">Teeth Whitening</option>
      </select>

      <div style={{ display: "flex", gap: 10 }}>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" style={{ marginTop: 10 }}>
        Confirm Booking
      </button>
    </form>
  );
}
