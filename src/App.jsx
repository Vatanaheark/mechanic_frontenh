import { Routes, Route, Link } from "react-router-dom";
import Register from "./views/Register.jsx";
import Login from "./views/Login.jsx";
import Profile from "./views/Profile.jsx";
import MechanicsList from "./views/MechanicsList.jsx";
import EditMechanic from "./views/EditMechanic.jsx";

function App() {
  return (
    <div style={{ padding: "1rem" }}>
      <nav style={{ marginBottom: "1rem" }}>
        <Link to="/register">Register</Link> | <Link to="/login">Login</Link> |{" "}
        <Link to="/profile">Profile</Link> |{" "}
        <Link to="/mechanics">Mechanics</Link>
      </nav>

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/mechanics" element={<MechanicsList />} />
        <Route path="/mechanics/:id/edit" element={<EditMechanic />} />
      </Routes>
    </div>
  );
}

export default App;
