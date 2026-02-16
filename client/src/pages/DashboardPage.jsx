import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import StatsCards from "../components/dashboard/StatsCards";
import PriorityChart from "../components/dashboard/PriorityChart";
import { fetchIssues } from "../features/issues/issuesSlice";

export default function DashboardPage() {
  const dispatch = useDispatch();
  const issues = useSelector((s) => s.issues.items);
  const projectId = useSelector((s) => s.projects.items[0]?.id);

  useEffect(() => {
    if (projectId) dispatch(fetchIssues(projectId));
  }, [dispatch, projectId]);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>
      <StatsCards issues={issues} />
      <PriorityChart issues={issues} />
    </div>
  );
}
