import { useState, useEffect } from "react";

const emptyTask = {
  title: "",
  description: "",
  status: "To Do",
  priority: "Medium",
  dueDate: "",
};

export default function TaskForm({ initialTask, onSubmit, onCancel }) {
  const [task, setTask] = useState(emptyTask);

  useEffect(() => {
    if (initialTask) {
      setTask({
        ...initialTask,
        dueDate: initialTask.dueDate
          ? initialTask.dueDate.substring(0, 10)
          : "",
      });
    } else {
      setTask(emptyTask);
    }
  }, [initialTask]);

  function handleChange(e) {
    setTask({ ...task, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(task);
  }

  return (
    <div className="modal-overlay">
      <form className="task-form" onSubmit={handleSubmit}>
        <h2>{initialTask ? "Edit Task" : "New Task"}</h2>

        <input
          name="title"
          placeholder="Task title"
          value={task.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description (optional)"
          value={task.description}
          onChange={handleChange}
          rows={3}
        />

        <div className="form-row">
          <label>
            Status
            <select name="status" value={task.status} onChange={handleChange}>
              <option>To Do</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
          </label>

          <label>
            Priority
            <select name="priority" value={task.priority} onChange={handleChange}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>
        </div>

        <label>
          Due date
          <input
            type="date"
            name="dueDate"
            value={task.dueDate}
            onChange={handleChange}
          />
        </label>

        <div className="form-actions">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="primary">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
