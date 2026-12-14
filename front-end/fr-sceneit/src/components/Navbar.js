"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  async function handleLogout() {
    await logout();          // sign out of Firebase
    router.push("/login");   // then go to the login page
  }

  return (
    <nav className="w-full flex items-center justify-between bg-slate-950 text-white px-6 py-4">
      <Link href="/" className="text-xl font-bold">
        Scene It
      </Link>

      {!loading && (
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link href="/profile" className="hover:underline">
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="bg-white text-slate-950 rounded px-3 py-1"
              >
                Log out
              </button>
            </>
          ) : (
            <Link href="/login" className="bg-white text-slate-950 rounded px-3 py-1">
              Log in
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}