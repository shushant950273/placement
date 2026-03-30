import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import api from "../../api/client";
import DashboardLayout from "../../components/DashboardLayout";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/admin/stats").then((res) => setStats(res.data)).catch(() => {});
  }, []);

  if (!stats) return <div className="p-6">Loading stats...</div>;

  const chartData = [
    { name: "Students", value: stats.students },
    { name: "Companies", value: stats.companies },
    { name: "Drives", value: stats.drives },
  ];

  return (
    <DashboardLayout
      title="Admin Dashboard"
      links={[
        { to: "/admin", label: "Dashboard" },
        { to: "/admin/drives", label: "Manage Drives" },
        { to: "/admin/students", label: "Students" },
        { to: "/admin/companies", label: "Companies" },
      ]}
    >
      <div className="p-6 space-y-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-slate-500">Total Students</p>
            <p className="text-2xl font-bold">{stats.students}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-slate-500">Total Drives</p>
            <p className="text-2xl font-bold">{stats.drives}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-slate-500">Total Applications</p>
            <p className="text-2xl font-bold">{stats.applications ?? 0}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-slate-500">Highest Package</p>
            <p className="text-2xl font-bold">{stats.highestPackage} LPA</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded shadow h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}
