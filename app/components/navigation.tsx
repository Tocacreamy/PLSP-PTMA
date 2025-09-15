"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { HiMenu } from "react-icons/hi";

const Navigation = () => {
  const navigation = [
    { text: "Home", link: "/home" },
    { text: "Read", link: "/read" },
    { text: "Login", link: "/login" },
  ];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolling, setisScrolling] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      setIsAtTop(window.scrollY === 0);

      setisScrolling(true);
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setisScrolling(false);
      }, 150);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <header className=" flex h-16 fixed w-full items-center ">
      <nav
        className={`transition transition-discrete flex items-center gap-1 container bg-linear-to-r from-blue-muhi to-green-muhi md:bg-amber-400 sm:bg-green-600 h-12 relative px-2 rounded-xl mx-2 hover:opacity-100 delay-50 
          ${
            isAtTop || isMenuOpen || isScrolling
              ? "opacity-100"
              : "opacity-40 hover:opacity-100"
          }`}
      >
        <button>
          <HiMenu
            onClick={toggleMenu}
            color="white"
            className="block md:hidden transition delay-75 ease-in-out size-8 hover:scale-110"
          />
        </button>
        <div
          className={`
            ${
              isMenuOpen
                ? isScrolling
                  ? setIsMenuOpen(!isMenuOpen)
                  : "fixed"
                : `hidden`
            }  top-15 bg-green-muhi rounded-xl  h-fit  w-80 flex flex-col  overflow-clip transition delay-75 ease-in-out `}
        >
          {navigation.map((nav) => (
            <Link
              key={nav.link}
              href={nav.link}
              className=" py-2 px-2 hover:bg-blue-muhi text-white"
            >
              {nav.text}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navigation;
