import { useEffect, useState } from "react";
import api from "../api/client";

export default function Shelters() {
  const [list, setList] = useState([]);
  useEffect(() => { api.get("/shelters/").then(r => setList(r.data.results || r.data)); }, []);
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Refugios</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {list.map(s => (
          <div key={s.id} className="bg-white rounded-lg shadow p-4">
            <h3 className="font-bold text-lg">{s.name}</h3>
            <p className="text-sm text-gray-600">{s.city}</p>
            <p className="text-sm mt-2">{s.description}</p>
            <p className="text-xs text-gray-500 mt-2">{s.phone} {s.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
