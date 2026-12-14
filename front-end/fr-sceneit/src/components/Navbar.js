"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

// Shared style for the Log in and Log out buttons
const authButton =
  "rounded-full border border-[#F5B841] px-4 py-1.5 text-sm font-semibold text-[#F5B841] hover:bg-[#1E2A5A]";

export default function Navbar() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#0B1026] text-white border-b-2 border-[#F5B841]">
      <div className="grid grid-cols-3 items-center px-5 py-3">
        {/* Left: profile */}
        <div>
          {!loading && user && (
            <Link href="/profile" className="text-sm font-semibold">
              Profile
            </Link>
          )}
        </div>

        {/* Middle: title */}
        <Link href="/" className="justify-self-center text-2xl font-extrabold tracking-wide">
          Scene <span className="text-[#F5B841]">It</span>
        </Link>

        {/* Right: actions */}
        <div className="flex items-center justify-end gap-4">
          {!loading &&
            (user ? (
              <>
                <Link
                  href="/reviews/new"
                  className="rounded-full bg-[#F5B841] px-4 py-1.5 text-sm font-semibold text-[#0B1026] hover:bg-white"
                >
                  New Review +
                </Link>
                <button onClick={handleLogout} className={authButton}>
                  Log out
                </button>
              </>
            ) : (
              <Link href="/login" className={authButton}>
                Log in
              </Link>
            ))}
        </div>
      </div>
    </nav>
  );
}