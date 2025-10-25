import React from 'react';

export default function Banner() {
  return (
    <div
      className="
        p-4 gap-4
        flex overflow-x-auto scroll-smooth snap-x snap-mandatory
        sm:flex-row sm:gap-4
        md:flex-row md:gap-4
        lg:grid lg:grid-cols-4 lg:overflow-x-hidden
        scrollbar-thin scrollbar-thumb-gray-400
      "
    >

      {/* Banner 1 */}
      <div className="relative snap-start min-w-[80%] sm:min-w-[80%] md:min-w-[80%] lg:min-w-0 h-[220px] group">
        <img
          src="/Carousel/banner-2.jpg"
          alt="Banner 2"
          className="w-full h-full object-cover rounded-md shadow transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-end pr-4">
          <div className="text-right">
            <h2 className="text-black font-semibold text-[18px] leading-snug w-50">
              Buy the women products with low price
            </h2>
            <span className="inline-block text-[#ff5252] font-semibold text-[18px] px-4 py-1 mt-4 rounded">
              $20
            </span>
            <div className="mt-4">
              <button className="text-black font-semibold text-[18px] underline hover:text-[#ff5252]">
                shop now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Banner 2 */}
      <div className="relative snap-start min-w-[80%] sm:min-w-[80%] md:min-w-[80%] lg:min-w-0 h-[220px] group">
        <img
          src="/Carousel/banner-3.png"
          alt="Banner 3"
          className="w-full h-full object-cover rounded-md shadow transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-start ml-3 pr-4">
          <div className="text-left">
            <h2 className="text-black font-semibold text-[18px] leading-snug w-30">
              Buy Men's Bags with low price
            </h2>
            <span className="inline-block text-[#ff5252] font-semibold text-[18px] px-4 py-1 mt-4 rounded">
              $20
            </span>
            <div className="mt-4">
              <button className="text-black font-semibold text-[18px] underline hover:text-[#ff5252]">
                shop now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Banner 3 */}
      <div className="relative snap-start min-w-[80%] sm:min-w-[80%] md:min-w-[80%] lg:min-w-0 h-[220px] group">
        <img
          src="/Carousel/banner-1.jpg"
          alt="Banner 1"
          className="w-full h-full object-cover rounded-md shadow transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-start ml-3 pr-4">
          <div className="text-left">
            <h2 className="text-black font-semibold text-[18px] leading-snug w-30">
              Buy Men's Bags with low price
            </h2>
            <span className="inline-block text-[#ff5252] font-semibold text-[18px] px-4 py-1 mt-4 rounded">
              $20
            </span>
            <div className="mt-4">
              <button className="text-black font-semibold text-[18px] underline hover:text-[#ff5252]">
                shop now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Banner 4 */}
      <div className="relative snap-start min-w-[80%] sm:min-w-[80%] md:min-w-[80%] lg:min-w-0 h-[220px] group">
        <img
          src="/Carousel/banner-4.jpg"
          alt="Banner 4"
          className="w-full h-full object-cover rounded-md shadow transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-end pr-4">
          <div className="text-right">
            <h2 className="text-black font-semibold text-[18px] leading-snug w-30">
              Buy the men Footwear with low price
            </h2>
            <span className="inline-block text-[#ff5252] font-semibold text-[18px] px-4 py-1 mt-4 rounded">
              $20
            </span>
            <div className="mt-4">
              <button className="text-black font-semibold text-[18px] underline hover:text-[#ff5252]">
                shop now
              </button>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
