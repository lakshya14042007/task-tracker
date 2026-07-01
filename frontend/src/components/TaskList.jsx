import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onEdit, onDelete, loading }) {
  if (loading) {
    return <p className="text-center text-slate-500 py-8">Loading tasks...</p>;
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
        <p className="text-slate-500">No tasks yet. Add one above to get started!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
