import React from 'react';
import { FaHome, FaSearch, FaRegHeart, FaUser } from 'react-icons/fa';
import { MdOutlineShoppingBag } from 'react-icons/md';

export default function MobileBottomNav() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-300 shadow-md">
      <div className="flex justify-around items-center h-14 text-xs text-gray-700">
        <div className="flex flex-col items-center">
          <FaHome className="text-lg mb-1" />
          <span>Home</span>
        </div>
        <div className="flex flex-col items-center">
          <FaSearch className="text-lg mb-1" />
          <span>Search</span>
        </div>
        <div className="flex flex-col items-center">
          <FaRegHeart className="text-lg mb-1" />
          <span>Wishlist</span>
        </div>
        <div className="flex flex-col items-center">
          <MdOutlineShoppingBag className="text-lg mb-1" />
          <span>Orders</span>
        </div>
        <div className="flex flex-col items-center">
          <FaUser className="text-lg mb-1" />
          <span>Account</span>
        </div>
      </div>
    </div>
  );
}
