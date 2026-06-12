import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api";

function EditMechanic() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    const fetchMechanic = async () => {
      try {
        // GET /mechanics/<id>
        const res = await api.get(`/mechanics/${id}`);
        setForm({
          name: res.data.name || "",
          email: res.data.email || "",
          phone: res.data.phone || "",
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchMechanic();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // PUT /mechanics/<id>
      await api.put(`/mechanics/${id}`, form);
      navigate("/mechanics");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      // DELETE /mechanics/<id>
      await api.delete(`/mechanics/${id}`);
      navigate("/mechanics");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Edit Mechanic</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
        />
        <br />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
        />
        <br />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
        />
        <br />
        <button type="submit">Save</button>
      </form>
      <button
        onClick={handleDelete}
        style={{ marginTop: "1rem", color: "red" }}
      >
        Delete Mechanic
      </button>
    </div>
  );
}

export default EditMechanic;
