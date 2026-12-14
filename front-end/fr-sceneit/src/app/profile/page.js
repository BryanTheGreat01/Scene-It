import Image from "next/image";
import ReviewCard from "../../../components/review";
import pfp from "./missing-profile-picture.png";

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
            <strong>Username:</strong> Jane Doe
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
      className="min-w-0 rounded-lg bg-reviewContainer-color p-8 [&>div]:w-full [&>div]:p-0 w-450 h-fit mt-10 mr-5 gap-10"
      >
        <ReviewCard />
      </div>
    </main>
  );
}
