import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function PetDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const [pet, setPet] = useState(null);
  const [vet, setVet] = useState([]);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/pets/${id}/`).then(r => setPet(r.data));
    api.get(`/vet/?pet=${id}`).then(r => setVet(r.data.results || r.data));
  }, [id]);

  const apply = async () => {
    setError("");
    try {
      await api.post("/adoptions/", { pet: id, message: msg });
      nav("/requests");
    } catch (e) {
      setError(e.response?.data?.detail || JSON.stringify(e.response?.data) || "Error");
    }
  };

  if (!pet) return <p>Cargando...</p>;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="h-80 bg-gray-200 flex items-center justify-center text-8xl">
          {pet.photo ? <img src={pet.photo} className="w-full h-full object-cover"/> : (pet.species === "CAT" ? "🐱" : "🐶")}
        </div>
      </div>
      <div>
        <h1 className="text-3xl font-bold">{pet.name}</h1>
        <p className="text-gray-600">{pet.breed} • {pet.age_years} años • {pet.size}</p>
        <p className="text-sm mt-1">Refugio: <b>{pet.shelter_name}</b> ({pet.shelter_city})</p>
        <p className="mt-4">{pet.description}</p>

        <h3 className="mt-6 font-bold">Historial veterinario</h3>
        {vet.length === 0 && <p className="text-sm text-gray-500">Sin registros.</p>}
        <ul className="text-sm mt-2 space-y-1">
          {vet.map(v => (
            <li key={v.id} className={v.overdue ? "text-red-600" : ""}>
              💉 {v.vaccine} — aplicada {v.applied_on}{v.next_due && ` · próxima ${v.next_due}`}{v.overdue && " (VENCIDA)"}
            </li>
          ))}
        </ul>

        {pet.has_overdue_vaccines && <p className="mt-4 p-3 bg-red-50 text-red-700 rounded">⚠️ Esta mascota tiene vacunas vencidas. No puede adoptarse hasta actualizarlas.</p>}

        {user?.role === "ADOPTER" && pet.status === "AVAILABLE" && !pet.has_overdue_vaccines && (
          <div className="mt-6 bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold mb-2">Solicitar adopción</h3>
            <textarea className="w-full border rounded p-2" rows="3" placeholder="Mensaje al refugio..." value={msg} onChange={e=>setMsg(e.target.value)} />
            {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
            <button onClick={apply} className="mt-2 bg-brand text-white px-4 py-2 rounded">Enviar solicitud</button>
          </div>
        )}
      </div>
    </div>
  );
}
