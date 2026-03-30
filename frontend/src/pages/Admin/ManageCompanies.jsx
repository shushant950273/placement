import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import DashboardLayout from "../../components/DashboardLayout";
import { fetchAdminCompanies, setCompanyApproval } from "../../features/admin/adminSlice";

export default function ManageCompanies() {
  const dispatch = useDispatch();
  const { companies, loading, error } = useSelector((s) => s.admin);

  useEffect(() => {
    dispatch(fetchAdminCompanies());
  }, [dispatch]);

  const approve = (id, isApproved) => {
    dispatch(setCompanyApproval({ companyUserId: id, isApproved }));
  };

  return (
    <DashboardLayout
      title="Manage Companies"
      links={[
        { to: "/admin", label: "Dashboard" },
        { to: "/admin/drives", label: "Manage Drives" },
        { to: "/admin/students", label: "Students" },
        { to: "/admin/companies", label: "Companies" },
      ]}
    >
      <div className="p-6">
        {error && <p className="text-red-600 mb-3">{error}</p>}
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-3">Company</th>
                <th className="p-3">Email</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((c) => (
                <tr key={c._id} className="border-t">
                  <td className="p-3">{c.companyName}</td>
                  <td className="p-3">{c.email}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs ${c.isApproved ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                      {c.isApproved ? "Approved" : "Pending"}
                    </span>
                  </td>
                  <td className="p-3 space-x-2">
                    <button
                      className="bg-emerald-600 text-white px-3 py-1 rounded disabled:opacity-50"
                      onClick={() => approve(c._id, true)}
                      disabled={loading}
                    >
                      Approve
                    </button>
                    <button
                      className="bg-rose-600 text-white px-3 py-1 rounded disabled:opacity-50"
                      onClick={() => approve(c._id, false)}
                      disabled={loading}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
              {!companies.length && !loading && (
                <tr>
                  <td className="p-4 text-slate-600" colSpan={4}>
                    No companies found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

