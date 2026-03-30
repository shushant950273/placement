import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import DashboardLayout from "../../components/DashboardLayout";
import { fetchAdminStudents } from "../../features/admin/adminSlice";

export default function ManageStudents() {
  const dispatch = useDispatch();
  const { students, loading, error } = useSelector((s) => s.admin);

  useEffect(() => {
    dispatch(fetchAdminStudents());
  }, [dispatch]);

  return (
    <DashboardLayout
      title="Manage Students"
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
                <th className="p-3">Name</th>
                <th className="p-3">Branch</th>
                <th className="p-3">CGPA</th>
                <th className="p-3">Skills</th>
              </tr>
            </thead>
            <tbody>
              {students.map((st) => (
                <tr key={st._id} className="border-t">
                  <td className="p-3">{st.name}</td>
                  <td className="p-3">{st.branch}</td>
                  <td className="p-3">{st.cgpa}</td>
                  <td className="p-3">{(st.skills || []).join(", ")}</td>
                </tr>
              ))}
              {!students.length && !loading && (
                <tr>
                  <td className="p-4 text-slate-600" colSpan={4}>
                    No students found.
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

