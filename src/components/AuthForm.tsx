// src/components/AuthForm.tsx
// This component allows users to sign in, create account, or sign in with Google.

import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

import { auth, googleProvider } from "../firebase";

export default function AuthForm() {
  // Controls whether user is logging in or creating account.
  const [isLogin, setIsLogin] = useState(true);

  // Stores email and password from the form.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Stores error message if login/signup fails.
  const [error, setError] = useState("");

  // Handles email/password login or signup.
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch {
      setError("Something went wrong. Please check your email and password.");
    }
  };

  // Handles Google sign-in popup.
  const handleGoogleLogin = async () => {
    setError("");

    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setError("Google sign-in failed. Please try again.");
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">Secure Task Manager</p>

        <h1>{isLogin ? "Welcome Back" : "Create Account"}</h1>

        <p className="subtitle">
          Sign in to manage your personal tasks securely with Firebase.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type="submit">
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        <button className="google-btn" onClick={handleGoogleLogin}>
          Continue with Google
        </button>

        {error && <p className="auth-error">{error}</p>}

        <button
          className="switch-auth"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Need an account? Sign up"
            : "Already have an account? Login"}
        </button>
      </section>
    </main>
  );
}