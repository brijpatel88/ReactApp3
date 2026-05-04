// src/api/tasks.ts
// Firebase task functions with user-specific task storage.

import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";

import { db } from "../firebase";

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  userId: string;
};

const tasksCollection = collection(db, "tasks");

// Get only tasks that belong to the logged-in user.
export async function getTasks(userId: string): Promise<Task[]> {
  const userTasksQuery = query(
    tasksCollection,
    where("userId", "==", userId)
  );

  const snapshot = await getDocs(userTasksQuery);

  return snapshot.docs.map((taskDoc) => ({
    id: taskDoc.id,
    ...(taskDoc.data() as Omit<Task, "id">),
  }));
}

// Add task with logged-in user's ID.
export async function addTask(title: string, userId: string) {
  await addDoc(tasksCollection, {
    title,
    completed: false,
    userId,
  });
}

// Update task complete status.
export async function updateTaskStatus(id: string, completed: boolean) {
  const taskRef = doc(db, "tasks", id);

  await updateDoc(taskRef, {
    completed,
  });
}

// Update task title.
export async function updateTaskTitle(id: string, title: string) {
  const taskRef = doc(db, "tasks", id);

  await updateDoc(taskRef, {
    title,
  });
}

// Delete task.
export async function deleteTask(id: string) {
  const taskRef = doc(db, "tasks", id);

  await deleteDoc(taskRef);
}