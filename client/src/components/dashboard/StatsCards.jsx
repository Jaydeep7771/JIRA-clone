export default function StatsCards({ issues }) {
  const open = issues.filter((i) => i.status !== "DONE").length;
  const closed = issues.length - open;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-slate-900 rounded p-4">Total Issues: {issues.length}</div>
      <div className="bg-slate-900 rounded p-4">Open: {open}</div>
      <div className="bg-slate-900 rounded p-4">Closed: {closed}</div>
    </div>
  );
}
