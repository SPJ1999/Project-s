import React, { useState } from "react";

export default function HomePage({ userId,username }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/home-details", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age, userId }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      alert("Details saved!");
      setName(""); setAge("");
    } else {
      alert(data.message || "Save failed");
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "40px auto" }}>
      <h2>Welcome {username}</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /><br /><br />
        <input
          type="number"
          placeholder="Enter your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        /><br /><br />
        <button type="submit">Save Details</button>
      </form>
    </div>
  );
}
