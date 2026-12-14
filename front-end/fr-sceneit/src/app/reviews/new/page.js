"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import CreateReview from "@/components/CreateReview";

export default function NewReviewPage() {
  const router = useRouter();
  const { user, loading } = useAuth(); 
  

  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null); // null = no search yet
  const [searching, setSearching] = useState(false);
  const [movie, setMovie] = useState(null); // the movie being reviewed
  const [error, setError] = useState("");

  // only logged-in users can write reviews
  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [loading, user, router]);

  async function handleSearch(event) {
    event.preventDefault();
    if (!query.trim()) return;

    setError("");
    setSearching(true);
    try {
      const data = await apiFetch("/api/movies?search=" + encodeURIComponent(query.trim()));
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  }

  if (loading || !user) return null;

  return (
    <main className="flex flex-col items-center justify-center gap-4 min-h-screen bg-background-color p-5">
      {movie ? (
        // The Create Review card from the mockup 
        <>
          <CreateReview movie={movie} onSubmitted={() => router.push("/")} />
          <button onClick={() => setMovie(null)} className="text-white text-sm hover:underline">
            Pick a different movie
          </button>
        </>
      ) : (
        // Choose the movie first, in a card the same shape as the review card 
        <section className="flex flex-col gap-4 w-full max-w-3xl bg-container-color rounded p-4 text-text-color">
          <h2 className="text-2xl font-bold">Which movie are you reviewing?</h2>

          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a movie..."
              className="flex-1 p-2 border border-[#7A7A7A] bg-transparent outline-none"
            />
            <button
              type="submit"
              disabled={searching}
              className="bg-[#B5B5B5] text-black px-7 py-2 hover:bg-[#A0A0A0] disabled:opacity-50"
            >
              {searching ? "Searching..." : "Search"}
            </button>
          </form>

          {error && <p className="text-red-600">{error}</p>}

          {results !== null &&
            (results.length === 0 ? (
              <p>No movies found.</p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-h-[60vh] overflow-y-auto">
                {results.map((m) => (
                  <button
                    key={m.movieId}
                    onClick={() => setMovie(m)}
                    className="text-left rounded p-2 hover:bg-[#A0A0A0]"
                  >
                    {m.posterUrl ? (
                      <img src={m.posterUrl} alt={m.title} className="w-full rounded" />
                    ) : (
                      <div className="w-full aspect-[2/3] rounded bg-[#7A7A7A]" />
                    )}
                    <p className="font-semibold mt-1">{m.title}</p>
                    <p className="text-sm">{m.year}</p>
                  </button>
                ))}
              </div>
            ))}
        </section>
      )}
    </main>
  );
}