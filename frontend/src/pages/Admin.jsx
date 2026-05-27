import { useEffect, useState } from "react";
import api from "../api/client";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const load = () => api.get("/auth/users/").then(r => setUsers(r.data.results || r.data));
  useEffect(() => { load(); }, []);
  const toggle = async (id) => { await api.post(`/auth/users/${id}/toggle_active/`); load(); };
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Administración de usuarios</h2>
      <table className="w-full bg-white rounded-lg shadow text-sm">
        <thead className="bg-gray-100 text-left">
          <tr><th className="p-3">Usuario</th><th>Email</th><th>Rol</th><th>Ciudad</th><th>Activo</th><th></th></tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id} className="border-t">
              <td className="p-3 font-semibold">{u.username}</td>
              <td>{u.email}</td><td>{u.role}</td><td>{u.city}</td>
              <td>{u.is_active ? "✅" : "❌"}</td>
              <td><button onClick={()=>toggle(u.id)} className="text-xs px-2 py-1 border rounded">Activar/Desactivar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
