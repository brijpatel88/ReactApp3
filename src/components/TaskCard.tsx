// src/components/TaskCard.tsx
// This component displays one task with complete, edit, save, cancel, and delete actions.

import { useState } from "react";
import type { Task } from "../api/tasks";

type TaskCardProps = {
  task: Task;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
};

export default function TaskCard({
  task,
  onToggle,
  onDelete,
  onEdit,
}: TaskCardProps) {
  // Controls whether the task is currently being edited.
  const [isEditing, setIsEditing] = useState(false);

  // Stores the updated task title while editing.
  const [editedTitle, setEditedTitle] = useState(task.title);

  // Saves the edited title.
  const handleSave = () => {
    if (!editedTitle.trim()) return;

    onEdit(task.id, editedTitle);
    setIsEditing(false);
  };

  // Cancels editing and restores the original title.
  const handleCancel = () => {
    setEditedTitle(task.title);
    setIsEditing(false);
  };

  return (
    <div className="task-card">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id, !task.completed)}
      />

      {isEditing ? (
        <input
          className="edit-input"
          value={editedTitle}
          onChange={(event) => setEditedTitle(event.target.value)}
        />
      ) : (
        <span className={task.completed ? "completed" : ""}>
          {task.title}
        </span>
      )}

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="save-btn" onClick={handleSave}>
              Save
            </button>
            <button className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="delete-btn" onClick={() => onDelete(task.id)}>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}