import { useState } from "react";

export default function NotebookBackground({
  tasks,
  completedCount,
  uncompletedCount,
  toggleTask,
  deleteTask,
  editTask
}) {
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  function startEdit(task) {
    setEditingId(task.id);
    setEditValue(task.title);
  }

  function saveEdit(id) {
    if (!editValue.trim()) return;
    editTask(id, editValue);
    setEditingId(null);
  }

  return (
    <div className="notebook-background">
      {tasks.length === 0 ? (
        <div className="empty-state">
          <span className="heart">♡</span>
          <p className="empty-title">No tasks yet!</p>
          <p className="empty-subtitle">Add your first task above 💖</p>
        </div>
      ) : (
        <ul className="task-list">
          {tasks.map(task => (
            <li key={task.id} className="task-row">
              <span
                className={`notebook-hole ${task.completed ? "checked" : ""}`}
                onClick={() => toggleTask(task.id)}
              />

              {editingId === task.id ? (
                <input
                  className="edit-input"
                  value={editValue}
                  onChange={e => setEditValue(e.target.value)}
                  onBlur={() => saveEdit(task.id)}
                  onKeyDown={e =>
                    e.key === "Enter" && saveEdit(task.id)
                  }
                  autoFocus
                />
              ) : (
                <span className={`task-text ${task.completed ? "done" : ""}`}>
                  {task.title}
                </span>
              )}

              <div className="task-actions">
                <button
                  className="icon-btn"
                  onClick={() => startEdit(task)}
                >
                  ✏️
                </button>
                <button
                  className="icon-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  🗑️
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="task-stats">
        <span>✅ Completed: {completedCount}</span>
        <span>🕒 Pending: {uncompletedCount}</span>
      </div>
    </div>
  );
}
