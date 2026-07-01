import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import EditTaskModal from "./components/EditTaskModal";
import * as taskApi from "./api/taskApi";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);

  const loadTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await taskApi.fetchTasks();
      setTasks(data);
    } catch (err) {
      setError("Failed to load tasks. Is the backend server running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  
  const handleAddTask = async (taskData) => {
    try {
      const newTask = await taskApi.createTask(taskData);
      setTasks((prev) => [newTask, ...prev]);
    } catch (err) {
      setError("Failed to add task. Please try again.");
    }
  };

  const handleUpdateTask = async (id, taskData) => {
    try {
      const updated = await taskApi.updateTask(id, taskData);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError("Failed to update task. Please try again.");
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError("Failed to delete task. Please try again.");
    }
  };

  const visibleTasks = tasks.filter((t) => filter === "all" || t.status === filter);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Task Tracker</h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage your tasks — add, view, edit, and delete, all in real time.
        </p>
      </header>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      <TaskForm onAddTask={handleAddTask} />

      <div className="flex gap-2 mb-4 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-3 py-1.5 text-sm font-medium rounded-full border transition-colors ${
              filter === f.value
                ? "bg-indigo-600 border-indigo-600 text-white"
                : "bg-white border-slate-300 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <TaskList
        tasks={visibleTasks}
        loading={loading}
        onEdit={setEditingTask}
        onDelete={handleDeleteTask}
      />

      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onSave={handleUpdateTask}
          onClose={() => setEditingTask(null)}
        />
      )}
    </div>
  );
}
