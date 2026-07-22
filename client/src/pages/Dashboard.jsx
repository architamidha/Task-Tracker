import { useEffect, useState } from "react";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import StatusColumn from "../components/StatusColumn.jsx";
import TaskForm from "../components/TaskForm.jsx";

const STATUSES = ["To Do", "In Progress", "Done"];

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [priorityFilter, setPriorityFilter] = useState("");
  const { user, logout } = useAuth();

  async function fetchTasks() {
    setLoading(true);
    const params = {};
    if (priorityFilter) params.priority = priorityFilter;
    const { data } = await api.get("/tasks", { params });
    setTasks(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [priorityFilter]);

  async function handleCreateOrUpdate(taskData) {
    if (editingTask) {
      await api.put(`/tasks/${editingTask._id}`, taskData);
    } else {
      await api.post("/tasks", taskData);
    }
    setShowForm(false);
    setEditingTask(null);
    fetchTasks();
  }

  async function handleDelete(id) {
    if (!confirm("Delete this task?")) return;
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  }

  async function handleStatusChange(id, status) {
    await api.put(`/tasks/${id}`, { status });
    fetchTasks();
  }

  function openEdit(task) {
    setEditingTask(task);
    setShowForm(true);
  }

  function openNew() {
    setEditingTask(null);
    setShowForm(true);
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>TaskFlow</h1>
        <div className="header-right">
          <span>Hi, {user?.name}</span>
          <button onClick={logout}>Log out</button>
        </div>
      </header>

      <div className="toolbar">
        <button className="primary" onClick={openNew}>
          + New Task
        </button>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="">All priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      {loading ? (
        <p className="loading">Loading tasks...</p>
      ) : (
        <div className="board">
          {STATUSES.map((status) => (
            <StatusColumn
              key={status}
              title={status}
              tasks={tasks.filter((t) => t.status === status)}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
              onEdit={openEdit}
            />
          ))}
        </div>
      )}

      {showForm && (
        <TaskForm
          initialTask={editingTask}
          onSubmit={handleCreateOrUpdate}
          onCancel={() => {
            setShowForm(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
}
