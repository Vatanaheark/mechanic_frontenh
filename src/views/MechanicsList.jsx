import { useEffect, useState } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";

function MechanicsList() {
  const [mechanics, setMechanics] = useState([]);

  useEffect(() => {
    const fetchMechanics = async () => {
      try {
        const res = await api.get("/mechanics");
        setMechanics(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMechanics();
  }, []);

  return (
    <div>
      <h2>All Mechanics</h2>
      <ul>
        {mechanics.map((m) => (
          <li key={m.id}>
            {m.name} {m.email && <>({m.email}) </>}
            <Link to={`/mechanics/${m.id}/edit`}>Edit</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MechanicsList;
