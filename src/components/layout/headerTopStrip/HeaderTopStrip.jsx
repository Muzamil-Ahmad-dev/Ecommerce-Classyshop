// HeaderTopStrip.js
import React from 'react';

export default function HeaderTopStrip() {
  return (
    <div className="header hidden lg:flex items-center justify-between px-10 text-[rgb(24%_24%_24%)] text-sm border-b border-gray-300 h-10 whitespace-nowrap overflow-hidden">
      <div className="left truncate">
        Get up to 50% off new season styles, limited time only
      </div>
      <div className="right flex gap-4">
        <a href="#" className="hover:text-[#ff5252]">Help Center</a>
        <a href="#" className="hover:text-[#ff5252]">Order Tracking</a>
      </div>
    </div>
  );
}
