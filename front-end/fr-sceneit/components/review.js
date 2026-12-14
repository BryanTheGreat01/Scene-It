import { Star, User } from "lucide-react";

export default function ReviewCard({
  name,
  userName,
  stars,
  review,
  posterUrl,
}) {
  return (
    <div className="flex flex-col bg-reviewContainer-color items-start w-3/4 rounded-t-lg p-10">
      <div className="flex bg-container-color flex-row gap-4 w-full p-3 items-stretch min-h-65">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={name}
            className="w-36 shrink-0 rounded object-cover"
          />
        ) : (
          <div className="w-36 shrink-0 rounded bg-[#7A7A7A]" />
        )}

        <div className="flex flex-col flex-1 min-w-0">
          <div className="flex flex-row items-start justify-between w-full">
            <div>
              <h1 className="text-text-color text-2xl font-bold">{name}</h1>
              <div className="flex">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={
                      i < stars
                        ? "fill-[#7A7A7A] text-[#7A7A7A]"
                        : "text-[#7A7A7A]"
                    }
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-row items-center justify-between gap-2">
              <h2 className="text-text-color text-lg font-semibold">
                {userName}
              </h2>
              <div className="flex flex-row items-center justify-between gap-2 bg-black w-10 h-10 rounded-3xl p-2">
                <User className="text-white" />
              </div>
            </div>
          </div>

          <p className="text-text-color text-lg font-semibold mt-4">{review}</p>
        </div>
      </div>
    </div>
  );
}
