// components/HeaderMain.js
import React from 'react';
import { CgProfile } from "react-icons/cg";
import { GrFavorite } from "react-icons/gr";
import { IoMdCart } from "react-icons/io";
import { FaSearch } from "react-icons/fa";

export default function HeaderMain() {
  return (
    <div className="hidden lg:grid  z-40 bg-white grid-cols-1 md:grid-cols-3 items-center gap-4 px-4 py-4 md:px-10 border-b border-gray-300">
      <div className="flex justify-center md:justify-start">
        <img src="/logo.jpg" alt="logo" className="h-10 object-contain" />
      </div>
      <div className="relative w-full max-w-md mx-auto">
        <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg" />
        <input
          type="text"
          placeholder="Search for Products..."
          className="w-full bg-gray-100 text-gray-800 h-12 pl-4 pr-10 rounded-md focus:outline-none"
        />
      </div>
      <div className="flex justify-center md:justify-end gap-6 text-2xl">
        <CgProfile className="cursor-pointer" />
        <GrFavorite className="cursor-pointer" />
        <IoMdCart className="cursor-pointer" />
      </div>
    </div>
  );
}
