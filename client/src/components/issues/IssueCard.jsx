export default function IssueCard({ issue }) {
  return (
    <article className="bg-slate-900 border border-slate-800 rounded p-3 mb-2">
      <h4 className="font-medium">{issue.title}</h4>
      <p className="text-xs text-slate-400">{issue.priority} · {issue.type}</p>
    </article>
  );
}
