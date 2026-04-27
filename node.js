// A simple React component to add a lead
import React, { useState } from "react";
import axios from "axios";

const AddLead = () => {
  const [lead, setLead] = useState({ name: "", email: "", status: "new" });

  const handleChange = (e) => setLead({ ...lead, [e.target.id]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:7700/api/leads", lead);
    alert("Lead added successfully!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" id="name" placeholder="Name" onChange={handleChange} />
      <input type="email" id="email" placeholder="Email" onChange={handleChange} />
      <select id="status" onChange={handleChange}>
        <option value="new">New</option>
        <option value="contacted">Contacted</option>
        <option value="converted">Converted</option>
      </select>
      <button type="submit">Add Lead</button>
    </form>
  );
};