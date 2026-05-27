import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ username:"", email:"", password:"", first_name:"", last_name:"", role:"ADOPTER", city:"", phone:"" });
  const [err, setErr] = useState("");
  const submit = async (e) => {
    e.preventDefault(); setErr("");
    try { await register(f); nav("/"); }
    catch (ex) { setErr(JSON.stringify(ex.response?.data) || "Error"); }
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <form onSubmit={submit} className="max-w-md mx-auto bg-white p-6 rounded-lg shadow mt-6 space-y-3">
      <h2 className="text-2xl font-bold">Crear cuenta</h2>
      <input className="w-full border rounded px-3 py-2" placeholder="Usuario" value={f.username} onChange={set("username")}/>
      <input className="w-full border rounded px-3 py-2" placeholder="Email" value={f.email} onChange={set("email")}/>
      <input type="password" className="w-full border rounded px-3 py-2" placeholder="Contraseña" value={f.password} onChange={set("password")}/>
      <div className="grid grid-cols-2 gap-3">
        <input className="border rounded px-3 py-2" placeholder="Nombre" value={f.first_name} onChange={set("first_name")}/>
        <input className="border rounded px-3 py-2" placeholder="Apellido" value={f.last_name} onChange={set("last_name")}/>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <input className="border rounded px-3 py-2" placeholder="Ciudad" value={f.city} onChange={set("city")}/>
        <input className="border rounded px-3 py-2" placeholder="Teléfono" value={f.phone} onChange={set("phone")}/>
      </div>
      <select className="w-full border rounded px-3 py-2" value={f.role} onChange={set("role")}>
        <option value="ADOPTER">Adoptante</option>
        <option value="SHELTER">Refugio</option>
      </select>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      <button className="w-full bg-brand text-white py-2 rounded">Registrar</button>
    </form>
  );
}
