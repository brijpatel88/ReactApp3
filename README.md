# 📝 Task Logger App (React + Firebase)

A modern, full-stack Task Logger application built using **React, TypeScript, and Firebase**.  
This project allows users to securely manage their personal tasks with authentication, real-time database operations, and a clean UI.

---

## 🎥 Demo Video

https://youtu.be/TQxPK0qGdLM

---

## 🚀 Features

### 🔐 Authentication
- User Sign Up (Email & Password)
- User Login
- Google Sign-In
- Secure Logout
- Each user sees only their own tasks

### 📋 Task Management (CRUD)
- ➕ Add new tasks
- ✏️ Edit existing tasks
- ✅ Mark tasks as complete
- ❌ Delete tasks

### 🎯 Smart Features
- Filter tasks (All / Pending / Completed)
- Dashboard stats (Total / Completed / Pending)
- User-specific task storage (Firestore)

### 🎨 UI / UX Enhancements
- Modern dark UI with gradients
- Smooth animations
- Toast notifications (Add / Edit / Delete / Complete)
- Responsive design (mobile friendly)

---

## 🛠️ Technologies Used

- React (Vite + TypeScript)
- Firebase Firestore (Database)
- Firebase Authentication
- CSS (Custom styling)
- Git & GitHub

---

## 📂 Project Structure

src/
├── api/
│   └── tasks.ts          # Firebase CRUD operations
├── components/
│   ├── AddTaskForm.tsx   # Add task form
│   ├── TaskCard.tsx      # Single task UI (edit/delete/complete)
│   ├── TaskList.tsx      # Task list renderer
│   └── AuthForm.tsx      # Login / Signup UI
├── firebase.ts           # Firebase configuration
├── App.tsx               # Main app logic
├── App.css               # Styling
└── main.tsx              # Entry point

--

## 📚 Learning Outcomes

This project demonstrates:

* React component architecture
* TypeScript in real-world apps
* Firebase Authentication integration
* Firestore CRUD operations
* State management with hooks
* UI/UX design thinking
* Building scalable frontend structure

## 👨‍💻 Author

Brijesh Patel
Mobile Web Developer Using AI


---

## 📄 License & Copyright

© 2026 Brijesh Patel. All rights reserved.

This project was created for educational and portfolio purposes.  
You are free to view and learn from the code, but you may not copy, distribute, or use it for commercial purposes without permission.

---