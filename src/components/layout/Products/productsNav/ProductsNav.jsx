"use client"

import { useState } from "react"

export default function ProdNav() {
  const [activeTab, setActiveTab] = useState("Fashion")

  const categories = [
    {
      title: "Fashion",
      subcategories: [
        { title: "Men", items: ["T-Shirts", "Shirts", "Jeans", "Jackets"] },
        { title: "Women", items: ["Kurtas", "Tops", "Sarees", "Dresses"] },
        { title: "Kids", items: ["T-Shirts", "Shorts", "Winterwear", "Sets"] },
      ],
    },
    {
      title: "Electronics",
      subcategories: [
        { title: "Mobiles", items: ["Samsung", "iPhone", "Realme", "Xiaomi"] },
        { title: "Laptops", items: ["Dell", "HP", "MacBook", "Lenovo"] },
        { title: "Accessories", items: ["Earphones", "Chargers", "Power Banks"] },
      ],
    },
    {
      title: "Bags",
      subcategories: [
        { title: "Men", items: ["Laptop Bags", "Backpacks", "Duffel Bags"] },
        { title: "Women", items: ["Handbags", "Tote Bags", "Clutches"] },
      ],
    },
    {
      title: "Footwear",
      subcategories: [
        { title: "Men", items: ["Sneakers", "Formal Shoes", "Sandals"] },
        { title: "Women", items: ["Heels", "Flats", "Boots"] },
      ],
    },
    {
      title: "Beauty",
      subcategories: [
        { title: "Makeup", items: ["Lipstick", "Foundation", "Eye Shadow"] },
        { title: "Skin Care", items: ["Moisturizers", "Face Wash", "Serums"] },
      ],
    },
    {
      title: "Wellness",
      subcategories: [
        { title: "Supplements", items: ["Vitamins", "Protein", "Herbal"] },
        { title: "Fitness", items: ["Yoga Mats", "Dumbbells", "Bands"] },
      ],
    },
    {
      title: "Jewellery",
      subcategories: [
        { title: "Women", items: ["Earrings", "Necklaces", "Bangles"] },
        { title: "Men", items: ["Chains", "Bracelets", "Rings"] },
      ],
    },
  ]

  return (
    <div className="w-full px-4 md:px-8 lg:px-16 py-6">
      <div className="main grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-24 items-start">
        {/* Left Column */}
        <div className="left max-w-full lg:max-w-[500px]">
          <h1 className="text-[20px] font-semibold text-gray-900 leading-snug">Popular Products</h1>
          <p className="text-[14px] text-gray-600 mt-2 leading-relaxed">
            Do not miss the current offers until the end of March.
          </p>
        </div>

        {/* Right Column (Nav Links) */}
        <div className="right w-full overflow-x-auto lg:overflow-visible">
          <div className="nav flex gap-6 lg:gap-10 text-base lg:text-lg md:justify-end whitespace-nowrap border-b border-gray-200 pb-1">
            {categories.map((category) => (
              <button
                key={category.title}
                onClick={() => setActiveTab(category.title)}
                className={`relative pb-1 transition-all duration-300 ease-in-out 
                  ${activeTab === category.title ? "text-[#ff5252] font-semibold" : "text-gray-600 hover:text-[#ff5252]"}`}
              >
                {category.title}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[2px] w-full transition-all duration-300 ease-in-out 
                  ${activeTab === category.title ? "bg-[#ff5252]" : "bg-transparent"}`}
                ></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
