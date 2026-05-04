// src/components/AddTaskForm.tsx
// This component shows the form used to add a new task.

import { useState } from "react";

type AddTaskFormProps = {
  onAddTask: (title: string) => void;
};

export default function AddTaskForm({ onAddTask }: AddTaskFormProps) {
  // Stores what the user types in the input box.
  const [title, setTitle] = useState("");

  // Runs when the form is submitted.
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    // Stop empty tasks from being added.
    if (!title.trim()) return;

    onAddTask(title);

    // Clear the input after adding.
    setTitle("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new task..."
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <button type="submit">Add Task</button>
    </form>
  );
}