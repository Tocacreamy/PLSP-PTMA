import React from "react";
import UserProfileCard from "@/components/customs/userProfileCard";
import Link from "next/link";
import { BsFillArrowUpRightCircleFill } from "react-icons/bs";

const page = () => {
  return (
    <section className="h-svh container pt-16 px-2 max-w-2xl lg:max-w-3xl ">
      <UserProfileCard name="Suroso Mardi" role="Anggota" />
      <div className=" flex flex-col items-center">
        <Link
          href={"/"}
          className="w-full text-center py-6 bg-green-muhi rounded-xl mt-5 flex gap-1 justify-center items-center text-lg  text-white font-semibold hover:bg-linear-to-r active:scale-95 hover:from-green-muhi hover:to-blue-muhi delay-150 transition duration-300 ease-in-out"
        >
          <BsFillArrowUpRightCircleFill />
          <button>Dashboard</button>
        </Link>
      </div>
    </section>
  );
};

export default page;
