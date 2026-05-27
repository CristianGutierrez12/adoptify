import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Pets from "./pages/Pets.jsx";
import PetDetail from "./pages/PetDetail.jsx";
import Shelters from "./pages/Shelters.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Requests from "./pages/Requests.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import MyPets from "./pages/MyPets.jsx";
import Admin from "./pages/Admin.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pets" element={<Pets />} />
          <Route path="/pets/:id" element={<PetDetail />} />
          <Route path="/shelters" element={<Shelters />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/requests" element={<ProtectedRoute><Requests /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute roles={["SHELTER","ADMIN"]}><Dashboard /></ProtectedRoute>} />
          <Route path="/my-pets" element={<ProtectedRoute roles={["SHELTER","ADMIN"]}><MyPets /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute roles={["ADMIN"]}><Admin /></ProtectedRoute>} />
        </Routes>
      </main>
    </>
  );
}
