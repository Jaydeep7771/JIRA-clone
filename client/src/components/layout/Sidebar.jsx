import { NavLink } from "react-router-dom";

const links = [
  ["/dashboard", "Dashboard"],
  ["/projects", "Projects"],
  ["/backlog", "Backlog"],
  ["/board", "Board"],
  ["/settings", "Settings"]
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 p-4 hidden md:block">
      <h1 className="font-bold text-xl mb-6">JIRA Clone</h1>
      <nav className="space-y-2">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} className="block p-2 rounded hover:bg-slate-800">
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
