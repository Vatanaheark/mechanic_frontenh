import { useEffect, useState } from "react";

function Profile() {
  const [mechanic, setMechanic] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("mechanic");
    if (stored) {
      setMechanic(JSON.parse(stored));
    }
  }, []);

  if (!mechanic) return <p>No mechanic selected or created yet.</p>;

  return (
    <div>
      <h2>Mechanic Profile</h2>
      <p>
        <strong>ID:</strong> {mechanic.id}
      </p>
      <p>
        <strong>Name:</strong> {mechanic.name}
      </p>
      {mechanic.email && (
        <p>
          <strong>Email:</strong> {mechanic.email}
        </p>
      )}
      {mechanic.phone && (
        <p>
          <strong>Phone:</strong> {mechanic.phone}
        </p>
      )}
    </div>
  );
}

export default Profile;
