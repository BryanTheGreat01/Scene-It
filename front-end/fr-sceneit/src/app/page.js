import ReviewCard from "../../components/review";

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
    <div className="flex flex-col items-center gap-4 min-h-screen bg-background-color p-5">
      {reviewBlock.map((review) => (
        <ReviewCard
          key={review.id}
          name={review.name}
          userName={review.userName}
          stars={review.stars}
          review={review.review}
        />
      ))}
    </div>
  );
}
