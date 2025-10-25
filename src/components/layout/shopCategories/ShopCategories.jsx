import React from 'react';
import { RiArrowDropDownLine } from "react-icons/ri";

export default function ShopCategories({ isOpen, onClose }) {
  return (
    <div className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300`}>
      {/* Logo Only */}
      <div className="px-4 py-3 border-b">
        <img src="/logo.jpg" alt="logo" className="h-10 object-contain" />
      </div>

      {/* Categories Heading + Close */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2 border-b">
        <h2 className="text-lg font-semibold">Categories</h2>
        <button onClick={onClose} className="text-gray-600 text-xl font-bold">✕</button>
      </div>

      {/* Category List */}
      <ul className="p-4 space-y-4 text-sm">
        <li className="flex justify-between items-center cursor-pointer hover:text-[#ff5252]">
          Fashion <RiArrowDropDownLine />
        </li>
        <li className="flex justify-between items-center cursor-pointer hover:text-[#ff5252]">
          Electronics <RiArrowDropDownLine />
        </li>
        <li className="flex justify-between items-center cursor-pointer hover:text-[#ff5252]">
          Bags <RiArrowDropDownLine />
        </li>
        <li className="flex justify-between items-center cursor-pointer hover:text-[#ff5252]">
          Beauty <RiArrowDropDownLine />
        </li>
        <li className="flex justify-between items-center cursor-pointer hover:text-[#ff5252]">
          Wellness <RiArrowDropDownLine />
        </li>
        <li className="flex justify-between items-center cursor-pointer hover:text-[#ff5252]">
          Jewellery <RiArrowDropDownLine />
        </li>
      </ul>
    </div>
  );
}
