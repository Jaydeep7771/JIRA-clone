import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const colors = ["#22c55e", "#eab308", "#f97316", "#ef4444"];

export default function PriorityChart({ issues }) {
  const priorities = ["LOW", "MEDIUM", "HIGH", "CRITICAL"].map((p) => ({
    name: p,
    value: issues.filter((i) => i.priority === p).length
  }));

  return (
    <div className="bg-slate-900 rounded p-4 h-72">
      <h3 className="mb-2">Issues by Priority</h3>
      <ResponsiveContainer>
        <PieChart>
          <Pie data={priorities} dataKey="value" outerRadius={90}>
            {priorities.map((_, i) => <Cell key={i} fill={colors[i]} />)}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
