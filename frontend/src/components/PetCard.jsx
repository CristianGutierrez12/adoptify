import { Link } from "react-router-dom";

export default function PetCard({ pet }) {
  return (
    <Link to={`/pets/${pet.id}`} className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      <div className="h-48 bg-gray-200 flex items-center justify-center text-5xl">
        {pet.photo ? <img src={pet.photo} alt={pet.name} className="w-full h-full object-cover"/> : (pet.species === "CAT" ? "🐱" : pet.species === "DOG" ? "🐶" : "🐾")}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-lg">{pet.name}</h3>
          <span className={`text-xs px-2 py-1 rounded ${pet.status === "AVAILABLE" ? "bg-green-100 text-green-700" : pet.status === "ADOPTED" ? "bg-gray-200 text-gray-600" : "bg-yellow-100 text-yellow-700"}`}>{pet.status}</span>
        </div>
        <p className="text-sm text-gray-600">{pet.breed || pet.species} • {pet.age_years} años • {pet.size}</p>
        <p className="text-xs text-gray-500 mt-1">{pet.shelter_name} - {pet.shelter_city}</p>
        {pet.has_overdue_vaccines && <p className="mt-2 text-xs text-red-600">⚠️ Vacunas vencidas</p>}
      </div>
    </Link>
  );
}
