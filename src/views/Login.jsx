import { useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [id, setId] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // This matches: GET /mechanics/<id>
      const res = await api.get(`/mechanics/${id}`);

      // Store selected mechanic as "logged in"
      localStorage.setItem("mechanic", JSON.stringify(res.data));

      setMessage("Mechanic selected!");
      navigate("/profile");
    } catch (err) {
      console.error(err);
      setMessage("Could not find mechanic with that ID");
    }
  };

  return (
    <div>
      <h2>Select Mechanic (Fake Login)</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Mechanic ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <br />
        <button type="submit">Load Mechanic</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;
