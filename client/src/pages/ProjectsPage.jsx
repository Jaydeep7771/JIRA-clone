import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "../features/projects/projectsSlice";

export default function ProjectsPage() {
  const dispatch = useDispatch();
  const { items } = useSelector((s) => s.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Projects</h2>
      <div className="grid gap-3">
        {items.map((project) => (
          <article key={project.id} className="bg-slate-900 rounded p-4 border border-slate-800">
            <h3 className="font-medium">{project.name} ({project.key})</h3>
            <p className="text-sm text-slate-400">{project.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
