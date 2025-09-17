import React from "react";
import type { Container } from "../../lib/types";
import { FaRegNewspaper } from 'react-icons/fa6';
// components/Container.js

const Container = ({ title, children }: Container) => {
  return (
    <section className=" py-4  px-2 sm:px-0 ">
      <div className="flex items-center  text-center gap-2 pb-4 ml-2">
        <FaRegNewspaper className=" scale-120 text-green-muhi"  />
        <h2 className="text-base sm:text-xl font-semibold text-gray-600  ">
          {title}
        </h2>
      </div>

      {/* 'children' akan dirender di sini */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 transition-all duration-75 ease-in-out ">
        {children}
      </div>
    </section>
  );
};

export default Container;
