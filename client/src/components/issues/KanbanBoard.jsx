import { DndContext } from "@dnd-kit/core";
import { useDispatch } from "react-redux";
import { optimisticMove, updateIssue } from "../../features/issues/issuesSlice";
import IssueCard from "./IssueCard";

const columns = ["TODO", "IN_PROGRESS", "DONE"];

export default function KanbanBoard({ issues }) {
  const dispatch = useDispatch();

  const onDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;
    const nextStatus = over.id;
    dispatch(optimisticMove({ issueId: active.id, status: nextStatus }));
    dispatch(updateIssue({ id: active.id, patch: { status: nextStatus } }));
  };

  return (
    <DndContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((col) => (
          <section key={col} id={col} className="bg-slate-900/50 border border-slate-800 rounded p-3 min-h-72">
            <h3 className="font-semibold mb-3">{col.replace("_", " ")}</h3>
            {issues.filter((i) => i.status === col).map((issue) => (
              <div key={issue.id} id={issue.id}>
                <IssueCard issue={issue} />
              </div>
            ))}
          </section>
        ))}
      </div>
    </DndContext>
  );
}
