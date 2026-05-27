import { useEffect, useState } from "react";
import api from "../api/client";
import PetCard from "../components/PetCard.jsx";

export default function Pets() {
  const [pets, setPets] = useState([]);
  const [f, setF] = useState({ species:"", size:"", shelter__city:"", search:"" });

  const load = async () => {
    const params = Object.fromEntries(Object.entries(f).filter(([,v]) => v));
    const { data } = await api.get("/pets/", { params });
    setPets(data.results || data);
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Mascotas disponibles</h2>
      <form onSubmit={(e) => { e.preventDefault(); load(); }} className="bg-white p-4 rounded-lg shadow mb-6 grid md:grid-cols-5 gap-3">
        <input className="border rounded px-3 py-2" placeholder="Buscar..." value={f.search} onChange={e=>setF({...f, search:e.target.value})}/>
        <select className="border rounded px-3 py-2" value={f.species} onChange={e=>setF({...f, species:e.target.value})}>
          <option value="">Especie</option><option value="DOG">Perro</option><option value="CAT">Gato</option><option value="OTHER">Otro</option>
        </select>
        <select className="border rounded px-3 py-2" value={f.size} onChange={e=>setF({...f, size:e.target.value})}>
          <option value="">Tamaño</option><option value="S">Pequeño</option><option value="M">Mediano</option><option value="L">Grande</option>
        </select>
        <input className="border rounded px-3 py-2" placeholder="Ciudad" value={f.shelter__city} onChange={e=>setF({...f, shelter__city:e.target.value})}/>
        <button className="bg-brand text-white rounded px-4">Filtrar</button>
      </form>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {pets.map(p => <PetCard key={p.id} pet={p} />)}
        {pets.length === 0 && <p className="text-gray-500">No hay mascotas con esos filtros.</p>}
      </div>
    </div>
  );
}
