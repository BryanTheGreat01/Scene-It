"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ReviewCard from "../../../components/review";
import pfp from "./missing-profile-picture.png";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [profile, setProfile] = useState(null); // { userId, username, createdAt }
  const [reviews, setReviews] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // wait until we know if the user is logged in or not before loading their profile
    if (loading) return;

    // logged out users should not be able to see this page
    if (!user) {
      router.push("/login");
      return;
    }

    async function loadProfile() {
      try {
        // who is the logged in user
        const me = await apiFetch("/api/users/me");
        setProfile(me);

        // load their reviews
        const myReviews = await apiFetch(
          "/api/users/" + me.userId + "/reviews",
        );
        setReviews(myReviews);
      } catch (err) {
        if (err.status === 403) {
          router.push("/signup"); // logged in, but no username yet
          return;
        }
        setError(err.message);
      } finally {
        setLoadingData(false);
      }
    }

    loadProfile();
  }, [loading, user, router]);

  // show nothing while checking login
  if (loading || !user) return null;

  return (
    <main className="min-h-screen w-full bg-background-color flex flex-col md:flex-row items-start gap-8 p-10">
      {/* Profile information */}
      <div className="w-full md:w-80 shrink-0 rounded-lg bg-reviewContainer-color p-6 border-t-4 border-[#F5B841]">
        <section className="flex flex-col items-center gap-4 rounded-md bg-container-color p-5 text-text-color">
          <Image
            src={pfp}
            alt="Profile Picture"
            className="w-28 h-28 rounded-full object-cover ring-4 ring-reviewContainer-color"
          />

          {loadingData ? (
            <p>Loading...</p>
          ) : profile ? (
            <>
              {/* Name */}
              <div className="text-center">
                <h1 className="text-2xl font-bold">{profile.username}</h1>
                <p className="text-sm break-all">{user.email}</p>
              </div>

              <hr className="w-full border-reviewContainer-color/30" />

              {/* Stats */}
              <div className="grid w-full grid-cols-2 gap-3 text-center">
                <div className="rounded-md bg-reviewContainer-color p-3 text-white">
                  <p className="text-2xl font-bold">{reviews.length}</p>
                  <p className="text-xs uppercase tracking-wide">Reviews</p>
                </div>
                <div className="rounded-md bg-reviewContainer-color p-3 text-white">
                  <p className="text-sm font-bold">
                    {new Date(profile.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-xs uppercase tracking-wide">
                    Member since
                  </p>
                </div>
              </div>
            </>
          ) : null}
        </section>
      </div>

      {/* The user's reviews */}
      <div className="flex-1 min-w-0 flex flex-col gap-6 rounded-lg bg-reviewContainer-color p-8 [&>div]:w-full [&>div]:p-0">
        {error && <p className="text-red-400">{error}</p>}

        {loadingData ? (
          <p className="text-white">Loading your reviews...</p>
        ) : !error && reviews.length === 0 ? (
          <p className="text-white">
            You haven&apos;t written any reviews yet.
          </p>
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
      </div>
    </main>
  );
}
