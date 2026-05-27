import { useEffect, useState } from "react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

const badge = (s) => ({
  PENDING:"bg-yellow-100 text-yellow-700",
  APPROVED:"bg-green-100 text-green-700",
  REJECTED:"bg-red-100 text-red-700",
}[s] || "bg-gray-100");

export default function Requests() {
  const { user } = useAuth();
  const [list, setList] = useState([]);
  const load = () => api.get("/adoptions/").then(r => setList(r.data.results || r.data));
  useEffect(() => { load(); }, []);
  const act = async (id, kind) => { await api.post(`/adoptions/${id}/${kind}/`); load(); };
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Solicitudes de adopción</h2>
      <div className="bg-white rounded-lg shadow divide-y">
        {list.map(r => (
          <div key={r.id} className="p-4 flex justify-between items-center">
            <div>
              <p className="font-semibold">{r.pet_name} <span className="text-gray-500">← {r.adopter_username}</span></p>
              <p className="text-sm text-gray-600">{r.message}</p>
              <p className="text-xs text-gray-400">{new Date(r.created_at).toLocaleString()}</p>
            </div>
            <div className="flex gap-2 items-center">
              <span className={`text-xs px-2 py-1 rounded ${badge(r.status)}`}>{r.status}</span>
              {(user.role === "SHELTER" || user.role === "ADMIN") && r.status === "PENDING" && (
                <>
                  <button onClick={()=>act(r.id,"approve")} className="text-xs px-2 py-1 bg-green-600 text-white rounded">Aprobar</button>
                  <button onClick={()=>act(r.id,"reject")} className="text-xs px-2 py-1 bg-red-600 text-white rounded">Rechazar</button>
                </>
              )}
            </div>
          </div>
        ))}
        {list.length === 0 && <p className="p-4 text-gray-500">No tienes solicitudes.</p>}
      </div>
    </div>
  );
}
