"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { apiFetch } from "@/lib/api";

export default function CreateReview({
    movie,
    onSubmitted,
    }) {
    const [review, setReview] = useState("");
    const [rating, setRating] = useState(0);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (rating === 0) {
            alert("Please choose a star rating before submitting.");
            return;
        }

        const reviewData = {
            rating: rating,
            content: review,
        };

        try {
            await apiFetch("/api/movies/" + movie.movieId + "/reviews", "POST", reviewData);

            // reviews and ratings reset after submission
            setReview("");
            setRating(0);
            onSubmitted();
        } catch (err) {
            alert(err.message);
        }
    };


    return (
        <form onSubmit={handleSubmit} className="flex flex-row gap-4 w-full max-w-3xl bg-container-color rounded p-4">

            <div className="w-36 shrink-0 self-start rounded bg-[#7A7A7A] overflow-hidden">
                {movie.posterUrl && (
                    <img src={movie.posterUrl} alt={`${movie.title} Poster`} />
                )}
            </div>

            <div className="flex flex-col flex-1 min-w-0">

                <h2 className="text-text-color text-2xl font-bold">{movie.title}</h2>

                <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                            size={20}
                            key={star}
                            className={`w-6 h-6 cursor-pointer ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                            onClick={() => setRating(star)}
                        />
                    ))}
                </div>

                <textarea
                placeholder="Write your review here..."
                value={review}
                onChange={(e) => setReview(e.target.value)}
                maxLength={5000}
                className="w-full flex-1 min-h-52 mt-2 p-2 border border-[#7A7A7A] bg-transparent
                text-text-color resize-none outline-none"
                rows={4}
                />


                <button type="submit"
                className="self-end bg-[#B5B5B5] text-black px-7 py-2 mt-2 hover:bg-[#A0A0A0]">
                    Submit Review
                </button>
            </div>

         </form>
    );
}