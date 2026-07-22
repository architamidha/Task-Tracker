import TaskCard from "./TaskCard.jsx";

export default function StatusColumn({ title, tasks, onDelete, onStatusChange, onEdit }) {
  return (
    <div className="status-column">
      <h2>
        {title} <span className="count">{tasks.length}</span>
      </h2>
      <div className="status-column-body">
        {tasks.length === 0 && <p className="empty">No tasks</p>}
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
}
