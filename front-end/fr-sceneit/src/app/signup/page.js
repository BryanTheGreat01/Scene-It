"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";

export default function SignupPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // if nobody is logged in, redirect to the login page
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [loading, user, router]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await apiFetch("/api/users/me", "POST", { username: username.trim() });
      router.push("/");
    } catch (err) {
      if (err.status === 409 && err.message === "Profile already exists") {
        router.push("/"); 
      } else {
        setError(err.message);
      }
    } finally {
      setSubmitting(false);
    }
  }

  // while Firebase is checking who's logged in, show nothing 
  if (loading || !user) {
    return null;
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-900 p-5">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white rounded-lg p-8 flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold text-center text-black">
          Choose a username
        </h1>
        <p className="text-sm text-slate-600 text-center">
          This is the name other people will see on your reviews.
        </p>

        <label className="flex flex-col gap-1 text-black">
          Username
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            maxLength={30}
            className="border rounded p-2"
          />
        </label>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="bg-slate-900 text-white rounded p-2 disabled:opacity-50"
        >
          {submitting ? "Saving..." : "Continue"}
        </button>
      </form>
    </main>
  );
}