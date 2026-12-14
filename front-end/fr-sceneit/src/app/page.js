"use client";

import { useEffect, useState } from "react";
import ReviewCard from "../../components/review";
import { apiFetch } from "@/lib/api";

export default function Home() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load the latest reviews once, when the page opens
  useEffect(() => {
    apiFetch("/api/reviews")
      .then((data) => setReviews(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="flex flex-col items-center gap-4 min-h-screen bg-background-color p-5">
      {error && <p className="text-red-400">{error}</p>}

      {loading ? (
        <p className="text-white">Loading reviews...</p>
      ) : error ? null : reviews.length === 0 ? (
        <p className="text-white">No reviews yet!</p>
      ) : (
        reviews.map((review) => (
          <ReviewCard
            key={review.reviewId}
            name={review.movieTitle}
            userName={review.username}
            stars={review.rating}
            review={review.content}
            posterUrl={review.posterUrl}
          />
        ))
      )}
    </main>
  );
}
