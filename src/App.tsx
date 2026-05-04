// src/App.tsx
// Main app with Firebase Authentication and user-specific tasks.

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import type { User } from "firebase/auth";

import "./App.css";

import { auth } from "./firebase";
import AuthForm from "./components/AuthForm";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";

import type { Task } from "./api/tasks";

import {
  getTasks,
  addTask,
  updateTaskStatus,
  updateTaskTitle,
  deleteTask,
} from "./api/tasks";

type FilterType = "all" | "pending" | "completed";

export default function App() {
  // Stores the logged-in Firebase user.
  const [user, setUser] = useState<User | null>(null);

  // Tracks if Firebase is still checking login status.
  const [authLoading, setAuthLoading] = useState(true);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterType>("all");
  const [toast, setToast] = useState("");

  // Shows short success message.
  const showToast = (message: string) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2500);
  };

  // Watch login/logout state.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Load tasks only for logged-in user.
  const loadTasks = async (userId: string) => {
    setLoading(true);
    const data = await getTasks(userId);
    setTasks(data);
    setLoading(false);
  };

  // Load tasks whenever user logs in.
  useEffect(() => {
    if (user) {
      loadTasks(user.uid);
    }
  }, [user]);

  const handleAddTask = async (title: string) => {
    if (!user) return;

    await addTask(title, user.uid);
    await loadTasks(user.uid);
    showToast("Task added successfully");
  };

  const handleToggleTask = async (id: string, completed: boolean) => {
    if (!user) return;

    await updateTaskStatus(id, completed);
    await loadTasks(user.uid);
    showToast(completed ? "Task completed" : "Task marked as pending");
  };

  const handleEditTask = async (id: string, title: string) => {
    if (!user) return;

    await updateTaskTitle(id, title);
    await loadTasks(user.uid);
    showToast("Task updated successfully");
  };

  const handleDeleteTask = async (id: string) => {
    if (!user) return;

    await deleteTask(id);
    await loadTasks(user.uid);
    showToast("Task deleted successfully");
  };

  const handleLogout = async () => {
    await signOut(auth);
    setTasks([]);
    showToast("Logged out successfully");
  };

  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  if (authLoading) {
    return <p className="loading-screen">Checking login...</p>;
  }

  if (!user) {
    return <AuthForm />;
  }

  return (
    <main className="app">
      {toast && <div className="toast">{toast}</div>}

      <section className="task-container">
        <div className="top-row">
          <div>
            <p className="eyebrow">React + Firebase Auth Project</p>
            <h1>Task Logger</h1>
            <p className="subtitle">
              Your private task dashboard with login, CRUD, filters, and
              Firebase.
            </p>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <p className="user-email">
          Signed in as <strong>{user.email}</strong>
        </p>

        <div className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <strong>{total}</strong>
          </div>

          <div className="stat-card">
            <span>Pending</span>
            <strong>{pending}</strong>
          </div>

          <div className="stat-card">
            <span>Completed</span>
            <strong>{completed}</strong>
          </div>
        </div>

        <AddTaskForm onAddTask={handleAddTask} />

        <div className="filter-bar">
          <button
            className={filter === "all" ? "active-filter" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "pending" ? "active-filter" : ""}
            onClick={() => setFilter("pending")}
          >
            Pending
          </button>

          <button
            className={filter === "completed" ? "active-filter" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>

        {loading ? (
          <p className="loading">Loading tasks...</p>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
            onEdit={handleEditTask}
          />
        )}
      </section>
    </main>
  );
}