export default function TaskCard({ task, onDelete, onStatusChange, onEdit }) {
  const priorityClass = `priority-${task.priority.toLowerCase()}`;
  const dueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString()
    : null;

  const isOverdue =
    task.dueDate &&
    task.status !== "Done" &&
    new Date(task.dueDate) < new Date().setHours(0, 0, 0, 0);

  return (
    <div className={`task-card ${priorityClass}`}>
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`badge ${priorityClass}`}>{task.priority}</span>
      </div>

      {task.description && <p className="task-desc">{task.description}</p>}

      {dueDate && (
        <p className={`task-due ${isOverdue ? "overdue" : ""}`}>
          Due: {dueDate} {isOverdue && "(overdue)"}
        </p>
      )}

      <div className="task-card-footer">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
        >
          <option>To Do</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <div className="task-actions">
          <button onClick={() => onEdit(task)}>Edit</button>
          <button className="danger" onClick={() => onDelete(task._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
