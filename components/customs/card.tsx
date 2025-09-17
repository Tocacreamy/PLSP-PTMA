import React from "react";
import Image from "next/image";
import type { Card } from "../../lib/types";


const Card = ({ title, imageUrl, date }: Card) => {
  return (
    <div  className=" sm:border-0 border-b-1 pb-2 ">
      <div className="flex transform hover:-translate-y-0.5 transition-transform duration-300 h-20 sm:flex-col sm:h-56 xl:h-72 md:h-64">
        <Image
          src={imageUrl}
          alt={title}
          width={200}
          height={200}
          className=" h-full min-w-1/3 w-1/3 sm:w-full sm:h-2/3 object-cover  rounded-lg md:rounded-lg"
        />
        <div className="px-4 sm:px-0 sm:pt-2">
          <p className="text-sm text-gray-500 mb-2">{date}</p>
          <h3 className="text-base md:text-lg font-semibold text-gray-800 leading-5">
            {title}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Card;
