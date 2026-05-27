import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center py-16">
      <h1 className="text-5xl font-bold text-brand mb-4">Encuentra a tu nuevo mejor amigo 🐾</h1>
      <p className="text-gray-600 max-w-2xl mx-auto mb-8">Adoptify conecta refugios con personas que quieren darle un hogar a una mascota. Busca, filtra y solicita tu adopción en minutos.</p>
      <div className="flex justify-center gap-4">
        <Link to="/pets" className="bg-brand text-white px-6 py-3 rounded-lg shadow">Ver mascotas</Link>
        <Link to="/register" className="border px-6 py-3 rounded-lg">Crear cuenta</Link>
      </div>
    </div>
  );
}
