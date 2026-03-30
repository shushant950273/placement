import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DashboardLayout from "../../components/DashboardLayout";
import {
  createAdminDrive,
  deleteAdminDrive,
  fetchAdminDrives,
  updateAdminDrive,
} from "../../features/admin/adminSlice";

const BRANCHES = ["CSE", "IT", "ECE", "EEE", "ME", "CE", "AI/DS"];

function DriveModal({ open, onClose, initial, onSubmit, loading }) {
  const [form, setForm] = useState(initial);

  useEffect(() => {
    setForm(initial);
  }, [initial]);

  const toggleBranch = (b) => {
    const set = new Set(form.branches);
    if (set.has(b)) set.delete(b);
    else set.add(b);
    setForm({ ...form, branches: Array.from(set) });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow w-full max-w-2xl">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-lg font-semibold">{initial._id ? "Edit Drive" : "Create Drive"}</h2>
          <button className="text-slate-600" onClick={onClose}>
            ✕
          </button>
        </div>
        <form
          className="p-4 grid md:grid-cols-2 gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(form);
          }}
        >
          <input
            className="border p-2 rounded"
            placeholder="Company Name"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            required
          />
          <input
            className="border p-2 rounded"
            placeholder="Role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            required
          />
          <input
            className="border p-2 rounded"
            placeholder="Package (LPA)"
            value={form.packageLpa}
            onChange={(e) => setForm({ ...form, packageLpa: e.target.value })}
            required
          />
          <input
            className="border p-2 rounded"
            placeholder="Vacancies"
            value={form.vacancy}
            onChange={(e) => setForm({ ...form, vacancy: e.target.value })}
            required
          />
          <input
            className="border p-2 rounded"
            placeholder="Min CGPA"
            value={form.minCgpa}
            onChange={(e) => setForm({ ...form, minCgpa: e.target.value })}
          />
          <input
            className="border p-2 rounded"
            type="date"
            value={form.driveDate}
            onChange={(e) => setForm({ ...form, driveDate: e.target.value })}
            required
          />
          <input
            className="border p-2 rounded"
            type="date"
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
          />
          <input
            className="border p-2 rounded"
            placeholder="Skills (comma separated)"
            value={form.skillsText}
            onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
          />

          <div className="md:col-span-2">
            <p className="text-sm font-medium mb-2">Branches</p>
            <div className="flex flex-wrap gap-2">
              {BRANCHES.map((b) => (
                <button
                  type="button"
                  key={b}
                  onClick={() => toggleBranch(b)}
                  className={`px-3 py-1 rounded border ${
                    form.branches.includes(b) ? "bg-slate-900 text-white" : "bg-white"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <textarea
              className="border p-2 rounded w-full h-24"
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="md:col-span-2 flex justify-end gap-2 pt-2">
            <button type="button" className="px-4 py-2 rounded border" onClick={onClose}>
              Cancel
            </button>
            <button
              className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ManageDrives() {
  const dispatch = useDispatch();
  const { drives, loading, error } = useSelector((s) => s.admin);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    dispatch(fetchAdminDrives());
  }, [dispatch]);

  const emptyForm = useMemo(
    () => ({
      _id: null,
      companyName: "",
      role: "",
      packageLpa: "",
      vacancy: "",
      minCgpa: 0,
      branches: [],
      skillsText: "",
      driveDate: "",
      deadline: "",
      description: "",
    }),
    []
  );

  const toPayload = (f) => ({
    companyName: f.companyName,
    role: f.role,
    packageLpa: Number(f.packageLpa),
    vacancy: Number(f.vacancy),
    date: f.driveDate,
    deadline: f.deadline || null,
    description: f.description || "",
    eligibility: {
      minCgpa: Number(f.minCgpa || 0),
      branches: f.branches || [],
      skills: (f.skillsText || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    },
  });

  const openCreate = () => {
    setEditing(null);
    setOpen(true);
  };

  const openEdit = (d) => {
    setEditing({
      _id: d._id,
      companyName: d.companyName || "",
      role: d.role || "",
      packageLpa: String(d.packageLpa ?? ""),
      vacancy: String(d.vacancy ?? ""),
      minCgpa: d.eligibility?.minCgpa ?? 0,
      branches: d.eligibility?.branches || [],
      skillsText: (d.eligibility?.skills || []).join(", "),
      driveDate: d.date ? String(d.date).slice(0, 10) : "",
      deadline: d.deadline ? String(d.deadline).slice(0, 10) : "",
      description: d.description || "",
    });
    setOpen(true);
  };

  const submit = async (f) => {
    const payload = toPayload(f);
    if (f._id) {
      await dispatch(updateAdminDrive({ id: f._id, payload }));
    } else {
      await dispatch(createAdminDrive(payload));
    }
    setOpen(false);
  };

  const remove = async (id) => {
    if (!confirm("Delete this drive?")) return;
    await dispatch(deleteAdminDrive(id));
  };

  return (
    <DashboardLayout
      title="Manage Drives"
      links={[
        { to: "/admin", label: "Dashboard" },
        { to: "/admin/drives", label: "Manage Drives" },
        { to: "/admin/students", label: "Students" },
        { to: "/admin/companies", label: "Companies" },
      ]}
    >
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">All Drives</h2>
          <button className="bg-blue-600 text-white px-3 py-2 rounded" onClick={openCreate}>
            Create Drive
          </button>
        </div>

        {error && <p className="text-red-600">{error}</p>}

        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-3">Company</th>
                <th className="p-3">Role</th>
                <th className="p-3">Package</th>
                <th className="p-3">Vacancies</th>
                <th className="p-3">Min CGPA</th>
                <th className="p-3">Date</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {drives.map((d) => (
                <tr key={d._id} className="border-t">
                  <td className="p-3">{d.companyName || "—"}</td>
                  <td className="p-3">{d.role}</td>
                  <td className="p-3">{d.packageLpa} LPA</td>
                  <td className="p-3">{d.vacancy}</td>
                  <td className="p-3">{d.eligibility?.minCgpa ?? 0}</td>
                  <td className="p-3">{String(d.date).slice(0, 10)}</td>
                  <td className="p-3 space-x-2">
                    <button className="px-3 py-1 rounded border" onClick={() => openEdit(d)}>
                      Edit
                    </button>
                    <button className="px-3 py-1 rounded bg-rose-600 text-white" onClick={() => remove(d._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {!drives.length && !loading && (
                <tr>
                  <td className="p-4 text-slate-600" colSpan={7}>
                    No drives yet. Click “Create Drive”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DriveModal
        open={open}
        onClose={() => setOpen(false)}
        initial={editing || emptyForm}
        onSubmit={submit}
        loading={loading}
      />
    </DashboardLayout>
  );
}

