import React, { useState, useEffect } from "react";
import { TbTruckDelivery,  } from "react-icons/tb";


export default function ProductCarousel() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setAnimate(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % 2);
      setAnimate(true);
    }, 100);
  };

  const handlePrev = () => {
    setAnimate(false);
    setTimeout(() => {
      setIndex((prev) => (prev - 1 + 2) % 2);
      setAnimate(true);
    }, 100);
  };

  return (
    <div className="w-full max-w-screen-xl mx-auto p-4">
      <div className="grid grid-cols-1 lg:grid-cols-[7fr_3fr] gap-4 h-auto">
        {/* LEFT: Carousel */}
        <div className="relative w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] overflow-hidden rounded-md shadow-md">
          {/* Slide One */}
          {index === 0 && (
            <>
              <img
                src="/Carousel/sample-1.jpg"
                alt="Slide One"
                className="absolute inset-0 w-full h-full object-cover z-0"
              />
            <div
  className={`absolute inset-0 flex items-center justify-end px-4 sm:px-6 md:px-8 z-10 w-full transition-all duration-700 ease-in-out ${
    animate ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
  }`}
>
  <div className="ml-auto w-full sm:w-[95%] md:w-[85%] lg:w-1/2 h-full flex flex-col items-end justify-center bg-opacity-50 p-4 sm:p-5 md:p-6 lg:p-8 rounded-xl text-black text-right">
    <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2">
Top Women’s Brands

    </h1>
    <p className="text-sm sm:text-base md:text-base leading-relaxed">
Style meets elegance — shop trending looks now.

    </p>
    <div className="mt-4">
      <div className="bg-[#ff5252] hover:bg-black w-fit px-6 py-2 rounded-full text-white text-sm font-semibold flex items-center justify-center shadow-md transition duration-300">
  SHOP NOW
</div>

    </div>
  </div>
</div>

            </>
          )}

          {/* Slide Two */}
          {index === 1 && (
            <>
              <img
                src="/Carousel/sampl-2.jpg"
                alt="Slide Two"
                className="absolute inset-0 w-full h-full object-cover z-0"
              />
              <div
  className={`absolute inset-0 flex items-center justify-end px-4 sm:px-6 md:px-8 z-10 w-full transition-all duration-700 ease-in-out ${
    animate ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
  }`}
>
  <div className="w-full sm:w-[95%] md:w-[85%] lg:w-1/2 h-full flex flex-col items-end justify-center bg-opacity-50 p-4 sm:p-5 md:p-6 lg:p-8 rounded-xl text-black text-right">
    <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2">
      Big Saving Days
    </h1>
    <p className="text-sm sm:text-base md:text-base leading-relaxed">
      Big Saving Days Sale — Apple iPhone 13 128GB, Pink
    </p>
    <div className="mt-4">
    <div className="bg-[#ff5252] hover:bg-black w-fit px-6 py-2 rounded-full text-white text-sm font-semibold flex items-center justify-center shadow-md transition duration-300">
  SHOP NOW
</div>

    </div>
  </div>
</div>

            </>
          )}

          {/* Navigation Arrows */}
          <div className="absolute inset-0 flex justify-between items-center px-2 md:px-4 z-20">
            <button
              onClick={handlePrev}
              className="bg-white text-black text-lg px-2 py-1 rounded-full shadow hover:bg-gray-200"
            >
              ‹
            </button>
            <button
              onClick={handleNext}
              className="bg-white text-black text-lg px-2 py-1 rounded-full shadow hover:bg-gray-200"
            >
              ›
            </button>
          </div>
        </div>

        {/* RIGHT: Two stacked blocks */}
        {/* RIGHT: Responsive scrollable banners with text overlay */}
<div className="lg:grid lg:grid-rows-2 lg:gap-4 mt-2 lg:mt-0 overflow-x-auto flex lg:flex-none gap-4">
  {/* Banner 1 */}
  <div className="relative min-w-[80%] lg:min-w-0 rounded-md shadow overflow-hidden group">
  <img
    src="/Carousel/banner-4.jpg"
    alt="Banner 1"
    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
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
{/* banner2 */}
<div className="relative min-w-[80%] lg:min-w-0 rounded-md shadow overflow-hidden group">
  <img
    src="/Carousel/banner-1.jpg"
    alt="Banner 2"
    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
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

</div>

      </div>

      {/* Footer */}
<div className="flex justify-center py-4 bg-white">
  <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4 w-full max-w-5xl px-4 sm:px-6 py-4 rounded-lg border-[3px] border-solid border-[#ff5252]">
    
    {/* Left: Icon + Title */}
    <div className="flex items-center gap-3 text-[#ff5252] font-semibold text-base sm:text-lg md:text-xl justify-start">
      <div className="text-4xl sm:text-5xl">
        <TbTruckDelivery />
      </div>
      <div className="text-left">FREE SHIPPING</div>
    </div>

    {/* Center: Description (Justified) */}
    <div className="text-gray-700 text-sm sm:text-base md:text-lg leading-snug text-justify">
      Free Delivery Now On Your First Order and over <span className="font-semibold">$200</span>
    </div>

    {/* Right: Note */}
    <div className="text-gray-600 font-bold flex justify-end items-center gap-1 text-base sm:text-lg md:text-xl text-right">
      <span>— Only</span>
      <span className="text-[#ff5252]">$200*</span>
    </div>

  </div>
</div>


    </div>
  );
}
