import { useState } from "react";
import { api } from "../api";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // This matches: POST /mechanics
      const res = await api.post("/mechanics", form);

      // Save the created mechanic so Profile can use it
      localStorage.setItem("mechanic", JSON.stringify(res.data));

      setMessage("Mechanic created successfully!");
    } catch (err) {
      console.error(err);
      setMessage("Failed to create mechanic");
    }
  };

  return (
    <div>
      <h2>Create Mechanic</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <br />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <br />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        <br />
        <button type="submit">Save Mechanic</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Register;
