import { useState } from "react";

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  "in-progress": "bg-blue-100 text-blue-700",
  completed: "bg-emerald-100 text-emerald-700",
};

const statusLabels = {
  pending: "Pending",
  "in-progress": "In Progress",
  completed: "Completed",
};

export default function TaskItem({ task, onEdit, onDelete }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm(`Delete task "${task.title}"?`)) return;
    setDeleting(true);
    try {
      await onDelete(task._id);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-slate-800 font-medium truncate">{task.title}</h3>
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${statusStyles[task.status]}`}
          >
            {statusLabels[task.status]}
          </span>
        </div>
        {task.description && (
          <p className="text-sm text-slate-500 mt-1 break-words">{task.description}</p>
        )}
        <p className="text-xs text-slate-400 mt-1">
          Created: {new Date(task.createdAt).toLocaleString()}
        </p>
      </div>

      <div className="flex gap-2 shrink-0">
        <button
          onClick={() => onEdit(task)}
          className="px-3 py-1.5 text-sm font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="px-3 py-1.5 text-sm font-medium rounded-lg border border-red-300 text-red-600 hover:bg-red-50 disabled:opacity-60 transition-colors"
        >
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
}
