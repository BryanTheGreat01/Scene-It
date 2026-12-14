import Image from "next/image";
import ReviewCard from "../../../components/review";
import pfp from "./missing-profile-picture.png";

// Sample profile and reviews for the layout preview.
const profile = { userName: "Alex", email: "alex@example.com" };
const reviews = [
  {
    id: 1,
    name: "Bullet Train",
    stars: 4,
    review: "The fight scenes kept me hooked.",
  },
  {
    id: 2,
    name: "Arrival",
    stars: 5,
    review: "The ending made me want to watch it again.",
  },
];

// export default function Page() {
//   return (
//     <main className="min-h-screen bg-background-color px-4 py-8">
//       <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[18rem_1fr]">
//         <section className="rounded-lg bg-reviewContainer-color p-4">
//           <div className="flex flex-col gap-3 rounded-md bg-container-color p-5 text-text-color">
//             <h1 className="text-center text-2xl font-semibold">
//               Profile Information
//             </h1>
//             <Image src={pfp} alt="Profile picture" className="self-center" />
//             <p>
//               <strong>Username:</strong> {profile.userName}
//             </p>
//             <p>
//               <strong>Email:</strong> {profile.email}
//             </p>

//             <button
//               type="button"
//               className="mt-2 self-center rounded-md bg-slate-950 px-4 py-2 font-bold text-red-400"
//             >
//               DELETE ACCOUNT
//             </button>
//           </div>
//         </section>

//         <section
//           aria-labelledby="reviews-heading"
//           className="min-w-0 rounded-lg bg-reviewContainer-color p-4"
//         >
//           <ul className="space-y-4">
//             {reviews.map(({ id, name, stars, review }) => (
//               <li
//                 key={id}
//                 className="[&>div]:w-full [&>div]:p-0 max-sm:[&_.items-stretch]:flex-col max-sm:[&_.shrink-0]:h-20"
//               >
//                 <ReviewCard
//                   name={name}
//                   userName={profile.userName}
//                   stars={stars}
//                   review={review}
//                 />
//               </li>
//             ))}
//           </ul>
//         </section>
//       </div>
//     </main>
//   );
// }

// import ReviewCard from "../../../components/review";

// import Image from "next/image";
// // T
// import pfp from "./temp-pfp.png";
//  --------------------

export default function Page() {
  return (
    <main className="min-h-screen w-full bg-background-color flex flex-row">
      {/* Containing div*/}
      <div className="p-8 rounded-md bg-reviewContainer-color w-250 h-fit mx-10 mt-10 ">
        {/* Profile Information */}
        <section className="bg-container-color text-text-color rounded-md flex flex-col gap-y-2 p-5 ">
          <h1 className="text-2xl font-semibold text-center">
            Profile Information
          </h1>
          <Image
            src={pfp}
            alt="Profile Picture"
            className="self-center"
          ></Image>
          <p>
            <strong>Username:</strong> Example
          </p>
          <p>
            <strong>Email:</strong> example@email.com
          </p>
          <button className="mt-2 self-center rounded-md bg-slate-950 px-4 py-2 font-bold text-red-400">
            DELETE ACCOUNT
          </button>
        </section>
      </div>
      {/* Container div*/}
      <div 
      // className="my-20 mr-5 px-7 py-8 bg-foreground text-text-color w-full h-fit rounded-md flex flex-col items-center gap-8"
      className="min-w-0 rounded-lg bg-reviewContainer-color p-8 [&>div]:w-full [&>div]:p-0 w-450 h-fit mt-10 mr-5 gap-10"
      >
        <ReviewCard />
      </div>
    </main>
  );
}
