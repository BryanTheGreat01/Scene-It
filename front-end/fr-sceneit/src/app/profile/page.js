import ReviewCard from "../../../components/review";

import Image from "next/image";
// T
import pfp from "./temp-pfp.png";
//  --------------------

export default function Page() {
  return (
    <main className="min-h-screen w-full bg-background-color flex flex-row">
      <div className="p-5 rounded-md bg-reviewContainer-color w-150 h-fit mx-10 mt-20 ">
        <section className="bg-foreground text-black rounded-md flex flex-col gap-y-2 p-5 ">
          <h1 className="text-2xl font-semibold text-center">
            Profile Information
          </h1>
          <Image
            src={pfp}
            alt="Profile Picture"
            className="self-center"
          ></Image>
          <p className="">Username: ---------------</p>
          <p className="">Email: --------------</p>
          <button className="text-left ">DELETE ACCOUNT</button>
        </section>
      </div>
      <div className="my-20 mr-5 px-7 py-8 bg-foreground text-black w-full min-h-screen rounded-md">
        <ReviewCard></ReviewCard>
      </div>
    </main>
  );
}
