import React, { useEffect, useState } from "react";
import api from "../components/api";

export default function Stores() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    api.get("/stores").then(res => setStores(res.data));
  }, []);

  return (
    <div className="card">
      <h2>Stores</h2>
      <ul>
        {stores.map(s => (
          <li key={s.id}>
            <h3>{s.name}</h3>
            <p>{s.address}</p>
            <p>⭐ {s.avgRating || "No Ratings Yet"}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
