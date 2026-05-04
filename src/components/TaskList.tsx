// src/components/TaskList.tsx
// This component shows all filtered tasks.

import type { Task } from "../api/tasks";
import TaskCard from "./TaskCard";

type TaskListProps = {
  tasks: Task[];
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
};

export default function TaskList({
  tasks,
  onToggle,
  onDelete,
  onEdit,
}: TaskListProps) {
  return (
    <div className="task-list">
      {tasks.length === 0 && (
        <div className="empty-state">
          <h3>No tasks found</h3>
          <p>Add a new task or change your filter.</p>
        </div>
      )}

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}