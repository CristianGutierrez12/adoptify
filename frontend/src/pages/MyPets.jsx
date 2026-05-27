import { useEffect, useState } from "react";
import api from "../api/client";

const EMPTY = {
  name: "", species: "DOG", breed: "", age_years: 0,
  size: "M", description: "", status: "AVAILABLE",
};

export default function MyPets() {
  const [pets, setPets] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/pets/mine/");
      setPets(data);
    } catch (e) {
      setError("No se pudieron cargar tus mascotas.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "age_years" ? Number(value) : value }));
  };

  const resetForm = () => { setForm(EMPTY); setEditingId(null); setError(""); };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        await api.patch(`/pets/${editingId}/`, form);
      } else {
        await api.post("/pets/", form);
      }
      resetForm();
      load();
    } catch (err) {
      setError(JSON.stringify(err.response?.data || err.message));
    }
  };

  const edit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name, species: p.species, breed: p.breed || "",
      age_years: p.age_years, size: p.size,
      description: p.description || "", status: p.status,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!confirm("¿Eliminar esta mascota?")) return;
    await api.delete(`/pets/${id}/`);
    load();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Mis mascotas</h2>

      <form onSubmit={submit} className="bg-white p-4 rounded-lg shadow mb-6 grid md:grid-cols-2 gap-3">
        <h3 className="md:col-span-2 font-bold">
          {editingId ? "Editar mascota" : "Nueva mascota"}
        </h3>
        <input name="name" value={form.name} onChange={onChange} placeholder="Nombre" required className="border p-2 rounded" />
        <input name="breed" value={form.breed} onChange={onChange} placeholder="Raza" className="border p-2 rounded" />
        <select name="species" value={form.species} onChange={onChange} className="border p-2 rounded">
          <option value="DOG">Perro</option>
          <option value="CAT">Gato</option>
          <option value="OTHER">Otro</option>
        </select>
        <select name="size" value={form.size} onChange={onChange} className="border p-2 rounded">
          <option value="S">Pequeño</option>
          <option value="M">Mediano</option>
          <option value="L">Grande</option>
        </select>
        <input type="number" min="0" name="age_years" value={form.age_years} onChange={onChange} placeholder="Edad (años)" className="border p-2 rounded" />
        <select name="status" value={form.status} onChange={onChange} className="border p-2 rounded">
          <option value="AVAILABLE">Disponible</option>
          <option value="PENDING">En proceso</option>
          <option value="ADOPTED">Adoptado</option>
        </select>
        <textarea name="description" value={form.description} onChange={onChange} placeholder="Descripción" className="border p-2 rounded md:col-span-2" rows={3} />
        {error && <p className="text-red-600 md:col-span-2 text-sm">{error}</p>}
        <div className="md:col-span-2 flex gap-2">
          <button className="px-4 py-2 rounded bg-brand text-white">
            {editingId ? "Guardar cambios" : "Crear mascota"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="px-4 py-2 rounded border">
              Cancelar
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p>Cargando...</p>
      ) : pets.length === 0 ? (
        <p className="text-gray-600">Aún no has publicado mascotas.</p>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-2">Nombre</th>
                <th className="p-2">Especie</th>
                <th className="p-2">Edad</th>
                <th className="p-2">Estado</th>
                <th className="p-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pets.map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="p-2 font-medium">{p.name}</td>
                  <td className="p-2">{p.species}</td>
                  <td className="p-2">{p.age_years}</td>
                  <td className="p-2">{p.status}</td>
                  <td className="p-2 flex gap-2">
                    <button onClick={() => edit(p)} className="px-3 py-1 rounded border">Editar</button>
                    <button onClick={() => remove(p.id)} className="px-3 py-1 rounded bg-red-600 text-white">Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}