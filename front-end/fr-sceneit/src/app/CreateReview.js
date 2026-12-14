"use client";

import { useState } from "react";
import { Star } from "lucide-react";

export default function CreateReview({
    name,
    moviePoster,
    }) {
    const [review, setReview] = useState("");
    const [rating, setRating] = useState(0);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!review.trim()) {
            alert("Please write a review before submitting.");
            return;
        }

        const reviewData = {
        movieId: movie.id,
        name: movie.title,
        stars: rating,
        review,
    };

    console.log("Submitted review", reviewData);

        //Reviews and ratings reset after submission
        setReview("");
        setRating(0); 
    };


    return (
        <section className="review-card">

            {/*movie poster*/}
            <div className="w-36 shrink-0 rounded bg-[#7A7A7A]">
                <img src={``} alt={`${movie.title} Poster`} />
            </div>

            {/*review details*/}
            <div className="flex flex-col flex-1 min-w-0">
                <h2 className="text-text-color text-2xl font-bold">{movie.title}</h2>
            </div>

            {/*star rating WIP*/}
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

            {/*review box*/}
            <div>
            <textarea
            placeholder="Write your review here..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
            className="w-full flex-1 min-h-52 mt-2 p-2 border border-[#7A7A7A] bg-transparent
            text-text-color resize-none outline-none"
            rows={4}
            />
            </div>

            {/*submit button*/}
            <div>
            <button type="submit"
            onClick={handleSubmit}
            className="self-end bg-[#B5B5B5] text-black px-7 py-2 mt-2 hover:bg-[#A0A0A0]">
                Submit Review
            </button>
            </div>

         </section>
    );
}