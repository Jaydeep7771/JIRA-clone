import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchIssues } from "../features/issues/issuesSlice";
import KanbanBoard from "../components/issues/KanbanBoard";

export default function BoardPage() {
  const dispatch = useDispatch();
  const issues = useSelector((s) => s.issues.items);
  const projectId = useSelector((s) => s.projects.items[0]?.id);

  useEffect(() => {
    if (projectId) dispatch(fetchIssues(projectId));
  }, [dispatch, projectId]);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Kanban Board</h2>
      <KanbanBoard issues={issues} />
    </div>
  );
}
