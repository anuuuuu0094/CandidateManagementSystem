import axios from "axios";
import { useState } from "react";

export default function CandidateForm() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    skills: "",
    experience: "",
    applied_position: "",
    status: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    await axios.post("http://localhost:8000/api/candidates", form);
    alert("Data Added");
  };

  return (
    <div>
      <h3>Add Candidate</h3>

      <input name="name" onChange={handleChange} placeholder="Name" />
      <input name="age" onChange={handleChange} placeholder="Age" />
      <input name="email" onChange={handleChange} placeholder="Email" />

      <button onClick={submit}>Submit</button>
    </div>
  );
}
