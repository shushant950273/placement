import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import Sidebar from "./Sidebar";

export default function DashboardLayout({ title, links, children }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar links={links} />
      <main className="flex-1">
        <header className="bg-white border-b p-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">{title}</h1>
          <button className="bg-slate-900 text-white px-3 py-1 rounded" onClick={onLogout}>
            Logout
          </button>
        </header>
        {children}
      </main>
    </div>
  );
}
