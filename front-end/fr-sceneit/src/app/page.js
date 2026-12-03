import { User } from "lucide-react";

const reviewBlock = [
  {
    id: 1,
    name: "Bullet-Train",
    userName: "John Doe",
    stars: 4,
    review: "Great Movie! i hope the trilogy comes out soon.",
  },
];
export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <div className=" flex flex-col bg-white text-black w-2/4 mt-3.5 items-center justify-center rounded-lg shadow-lg p-5">
        {reviewBlock.map((review) => (
          <ul
            key={review.id}
            className="flex flex-col bg-blue-500 items-start w-full h-50 bg-cover bg-center rounded-t-lg p-3"
          >
            <li className="flex bg-red-700 flex-col w-full p-1 items-start">
              <div className="flex flex-row items-start justify-between w-full">
                <h1 className="text-white text-2xl font-bold">{review.name}</h1>
                <div className="flex flex-row items-center justify-between gap-2">
                  <h2 className="text-white text-lg font-semibold">
                    {review.userName}
                  </h2>
                  <div className="flex flex-row items-center justify-between gap-2 bg-black w-10 h-10 rounded-3xl p-2">
                    <User className="text-white" />
                  </div>
                </div>
              </div>
              <div className="bg-purple-700 flex flex-row items-start justify-between w-full">
                {review.stars}
              </div>
              <div>
                <p className="text-white text-lg font-semibold mt-10">
                  {review.review}
                </p>
              </div>
            </li>
          </ul>
        ))}
      </div>
    </div>
  );
}
