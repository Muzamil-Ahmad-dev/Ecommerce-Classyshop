import React from 'react';
import { HiMiniEye } from 'react-icons/hi2';
import { PiTreeViewLight } from "react-icons/pi";
import { CiHeart } from "react-icons/ci";
import { FaStar } from "react-icons/fa";

// ⭐ StarRating Component
const StarRating = ({ rating }) => {
  const totalStars = 5;
  return (
    <div className="flex">
      {[...Array(totalStars)].map((_, index) => {
        const filled = index < rating;
        return (
          <FaStar
            key={index}
            className={`text-[16px] ${filled ? 'text-yellow-400' : 'text-white'} drop-shadow`}
          />
        );
      })}
    </div>
  );
};

// 📦 ProductCard Component
export default function ProductCard({ image, hoverImage, title, rating = 4 }) {
  return (
    <div className="w-[190px] max-w-sm bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative w-full h-52 bg-gray-100 group overflow-hidden">
        {/* First Image */}
        <img 
          src={image || "/Products/men/Men-shirt-full.jpg"} 
          alt={title}
          className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
        />

        {/* Second Image */}
        <img 
          src={hoverImage || "/Products/men/Men-shirt.jpg"} 
          alt={`${title} hover`}
          className="absolute top-0 left-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Discount Label */}
        <div className="absolute bottom-42 left-2 bg-[#ff5252] bg-opacity-50 text-white px-2 py-1 rounded text-sm">
          10%
        </div>

        {/* Icons */}
        <div className="absolute bottom-4 right-2">
          <div className="flex flex-col items-center gap-2">
            {[HiMiniEye, PiTreeViewLight, CiHeart].map((Icon, i) => (
              <div
                key={i}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-black hover:bg-[#ff5252] cursor-pointer"
              >
                <Icon size={16} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h1 className='text-[13px] hover:text-[#ff5252]'>CALFOUTIS</h1>
        <p className='font-bold text-sm hover:text-[#ff5252]'>Men Opaque Casual shirt..</p>

        {/* ⭐ Rating */}
        <StarRating rating={rating} />

        {/* Price */}
        <div className="grid grid-cols-2 items-center mt-2">
          <div className="text-left text-sm text-gray-800 line-through">100$</div>
          <div className="text-right text-sm text-[#ff5252]">70$</div>
        </div>

        {/* Add to Cart Button */}
        <button className="mt-4 px-4 py-2 text-sm bg-[#ff5252] text-white rounded hover:bg-black transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
