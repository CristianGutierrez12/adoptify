import { useEffect, useState } from "react";
import api from "../api/client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const COLORS = ["#22c55e","#eab308","#9ca3af"];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => { api.get("/adoptions/stats/").then(r => setStats(r.data)); }, []);
  if (!stats) return <p>Cargando...</p>;

  const byMonth = {};
  stats.by_month.forEach(x => {
    if (!byMonth[x.month]) byMonth[x.month] = { month: x.month, AVAILABLE:0, ADOPTED:0, PENDING:0 };
    byMonth[x.month][x.status] = x.count;
  });
  const monthData = Object.values(byMonth);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard del refugio</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-bold mb-2">Estado de mascotas</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={stats.by_status} dataKey="n" nameKey="status" outerRadius={90} label>
                {stats.by_status.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
              </Pie>
              <Tooltip /><Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-bold mb-2">Por mes</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthData}>
              <XAxis dataKey="month" /><YAxis /><Tooltip /><Legend />
              <Bar dataKey="AVAILABLE" fill="#22c55e" />
              <Bar dataKey="ADOPTED" fill="#9ca3af" />
              <Bar dataKey="PENDING" fill="#eab308" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
