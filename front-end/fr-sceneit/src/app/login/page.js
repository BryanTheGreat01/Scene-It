"use client";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { apiFetch } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false); 
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setError("");
    setSubmitting(true);

    try {
      if (isSignUp) {
        // if new account, create the account in firebase then username for backend
        await createUserWithEmailAndPassword(auth, email, password);
        router.push("/signup"); // go to the page where they can pick a username
      } else {
        // if existing account, sign in, then check for profile in backend
        await signInWithEmailAndPassword(auth, email, password);
        try {
          await apiFetch("/api/users/me");
          router.push("/"); // profile exists
        } catch (err) {
          if (err.status === 403) {
            router.push("/signup"); // signed up in firebase earlier but never picked a username for backend
          } else {
            throw err;
          }
        }
      }
    } catch (err) {
      setError(friendlyMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogle() {
    setError("");
    setSubmitting(true);
    try {
      // opens google account picker
      await signInWithPopup(auth, new GoogleAuthProvider());

      // does this user have a profile yet
      try {
        await apiFetch("/api/users/me");
        router.push("/");
      } catch (err) {
        if (err.status === 403) {
          router.push("/signup"); // first time signing in with google
        } else {
          throw err;
        }
      }
    } catch (err) {
      setError(friendlyMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-900 p-5">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white rounded-lg p-8 flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold text-center text-black">
          {isSignUp ? "Create an account" : "Log in to Scene It"}
        </h1>

        <label className="flex flex-col gap-1 text-black">
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border rounded p-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-black">
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="border rounded p-2"
          />
        </label>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="bg-slate-900 text-white rounded p-2 disabled:opacity-50"
        >
          {submitting ? "Please wait..." : isSignUp ? "Sign up" : "Log in"}
        </button>

        <button
          type="button"
          onClick={handleGoogle}
          disabled={submitting}
          className="border border-slate-300 rounded p-2 text-black disabled:opacity-50"
        >
          Continue with Google
        </button>

        <button
          type="button"
          onClick={() => {
            setIsSignUp(!isSignUp);
            setError("");
          }}
          className="text-sm text-slate-600 underline"
        >
          {isSignUp
            ? "Already have an account? Log in"
            : "New here? Create an account"}
        </button>
      </form>
    </main>
  );
}

// turn Firebase error codes into messages 
function friendlyMessage(error) {
  switch (error.code) {
    case "auth/invalid-credential":
      return "Incorrect email or password.";
    case "auth/email-already-in-use":
      return "An account with this email already exists.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/popup-closed-by-user":
      return "Google sign-in was cancelled.";
    default:
      return error.message || "Something went wrong. Please try again.";
  }
}
