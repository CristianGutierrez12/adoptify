import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [err, setErr] = useState("");
  const submit = async (e) => {
    e.preventDefault(); setErr("");
    try { await login(u,p); nav("/"); } catch { setErr("Credenciales inválidas"); }
  };
  return (
    <form onSubmit={submit} className="max-w-sm mx-auto bg-white p-6 rounded-lg shadow mt-10 space-y-3">
      <h2 className="text-2xl font-bold">Ingresar</h2>
      <input className="w-full border rounded px-3 py-2" placeholder="Usuario" value={u} onChange={e=>setU(e.target.value)}/>
      <input type="password" className="w-full border rounded px-3 py-2" placeholder="Contraseña" value={p} onChange={e=>setP(e.target.value)}/>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      <button className="w-full bg-brand text-white py-2 rounded">Entrar</button>
      <p className="text-sm text-center">¿No tienes cuenta? <Link to="/register" className="text-brand">Regístrate</Link></p>
    </form>
  );
}
