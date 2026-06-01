import "./tasks.css";

export default function TaskCard({ task }) {
  return (
    <div className="task-card">

      <div className="task-card-header">
        <h4>{task.name}</h4>
        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      <p className="task-desc">{task.description}</p>

      <div className="task-meta">
        <span>{task.project}</span>
        <span>👤 {task.assignee}</span>
      </div>

    </div>
  );
}