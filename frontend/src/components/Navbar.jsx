import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <nav className="bg-white shadow sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-brand">🐾 Adoptify</Link>
        <div className="flex gap-4 items-center text-sm">
          <Link to="/pets" className="hover:text-brand">Mascotas</Link>
          <Link to="/shelters" className="hover:text-brand">Refugios</Link>
          {user && <Link to="/requests" className="hover:text-brand">Solicitudes</Link>}
          {(user?.role === "SHELTER" || user?.role === "ADMIN") && (
            <>
              <Link to="/dashboard" className="hover:text-brand">Dashboard</Link>
              <Link to="/my-pets" className="hover:text-brand">Mis mascotas</Link>
            </>
          )}
          {user?.role === "ADMIN" && <Link to="/admin" className="hover:text-brand">Admin</Link>}
          {!user ? (
            <>
              <Link to="/login" className="px-3 py-1 rounded border">Ingresar</Link>
              <Link to="/register" className="px-3 py-1 rounded bg-brand text-white">Registrarse</Link>
            </>
          ) : (
            <>
              <span className="text-gray-600">{user.username} ({user.role})</span>
              <button onClick={() => { logout(); nav("/"); }} className="px-3 py-1 rounded border">Salir</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
