import React from "react";
import { FaRegUserCircle } from "react-icons/fa";
import type { UserCard } from "@/lib/types";

const UserProfileCard = ({ name, role }: UserCard) => {
  return (
    <div className="border-b-1 p-8 h-40 flex items-center gap-5">
      <FaRegUserCircle className="text-green-muhi size-24" />
      <div className=" h-full flex flex-col justify-center w-full">
        <h2 className="text-3xl font-bold  text-gray-600  w-full">{name}</h2>
        <div className="border-white border-2 w-fit px-2 rounded-xl shadow-md bg-linear-to-r to-blue-muhi from-green-muhi text-white">
          <h3 className="text-sm pb-1">{role}</h3>
        </div>
      </div>
    </div>
  );
};

export default UserProfileCard;
