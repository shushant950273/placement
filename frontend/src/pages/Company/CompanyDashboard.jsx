import { useState } from "react";
import api from "../../api/client";
import DashboardLayout from "../../components/DashboardLayout";

export default function CompanyDashboard() {
  const [form, setForm] = useState({
    role: "",
    packageLpa: "",
    vacancy: "",
    date: "",
    eligibility: { minCgpa: 0, branches: [], skills: [] },
  });

  const createDrive = async (e) => {
    e.preventDefault();
    await api.post("/company/drive", {
      ...form,
      packageLpa: Number(form.packageLpa),
      vacancy: Number(form.vacancy),
    });
    alert("Drive created");
  };

  return (
    <DashboardLayout title="Company Dashboard" links={[{ to: "/company", label: "Create Drive" }]}>
      <div className="p-6">
        <form onSubmit={createDrive} className="bg-white rounded-xl shadow p-4 max-w-xl space-y-3">
          <input className="w-full border p-2 rounded" placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required />
          <input className="w-full border p-2 rounded" placeholder="Package (LPA)" value={form.packageLpa} onChange={(e) => setForm({ ...form, packageLpa: e.target.value })} required />
          <input className="w-full border p-2 rounded" placeholder="Vacancy" value={form.vacancy} onChange={(e) => setForm({ ...form, vacancy: e.target.value })} required />
          <input className="w-full border p-2 rounded" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Create Drive</button>
        </form>
      </div>
    </DashboardLayout>
  );
}
