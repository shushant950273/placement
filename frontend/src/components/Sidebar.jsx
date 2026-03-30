import { NavLink } from "react-router-dom";

export default function Sidebar({ links }) {
  return (
    <aside className="w-60 min-h-screen bg-slate-900 text-slate-100 p-4">
      <h2 className="text-xl font-bold mb-6">Campus Placement</h2>
      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `block rounded px-3 py-2 ${isActive ? "bg-slate-700" : "hover:bg-slate-800"}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
