/**
 * @file Navbar.jsx
 * @description Responsive navigation bar for e-commerce frontend.
 * Includes mobile sidebar, hover dropdown menus, and category management.
 * 
 * Note: This component is frontend-only. Admin panel should be built separately.
 */

import React, { useState, useEffect, useRef } from "react";
import { FaBars } from "react-icons/fa";
import { IoMdCart } from "react-icons/io";
import { IoRocketOutline } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import ShopCategories from "../shopCategories/ShopCategories";

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const dropdownRefs = useRef({});

  /** Menu configuration */
  const menuItems = [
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
  ];

  /** Close dropdown if clicked outside */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownOpen !== null &&
        dropdownRefs.current[dropdownOpen] &&
        !dropdownRefs.current[dropdownOpen].contains(event.target)
      ) {
        setDropdownOpen(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  /** Disable scroll when sidebar open */
  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", sidebarOpen);
  }, [sidebarOpen]);

  /** Calculate dropdown position dynamically */
  const handleMouseEnter = (idx) => {
    if (window.innerWidth >= 1024) {
      const el = dropdownRefs.current[idx];
      if (el) {
        const rect = el.getBoundingClientRect();
        setDropdownPosition({
          top: rect.bottom,
          left: rect.left,
        });
      }
      setDropdownOpen(idx);
    }
  };

  return (
    <>
      {/* Sidebar Component (for mobile) */}
      <ShopCategories isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="main w-full relative z-10">
        {/* Mobile Navigation */}
        <div className="mobile-nav grid grid-cols-3 items-center justify-between border-b border-gray-300 h-16 lg:hidden px-4">
          <div
            className="humbarger text-xl cursor-pointer"
            onClick={() => setSidebarOpen(true)}
          >
            <FaBars />
          </div>

          <div className="logo flex justify-center">
            <img src="logo.jpg" alt="Logo" className="h-8" />
          </div>

          <div className="icon text-2xl flex justify-end">
            <IoMdCart className="cursor-pointer mr-2" />
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="grid grid-cols-[auto_1fr_auto] navigation w-full h-16 border-b border-gray-300 items-center px-4 relative z-10 bg-white">
          {/* Left Section */}
          <div className="hidden lg:flex gap-6 ml-6">
            <div
              onClick={() => setSidebarOpen(true)}
              className="hamburger flex flex-col justify-center items-start gap-1 cursor-pointer mt-2"
            >
              <span className="w-6 h-0.5 bg-black rounded-sm"></span>
              <span className="w-3 h-0.5 bg-black rounded-sm ml-0.5"></span>
              <span className="w-6 h-0.5 bg-black rounded-sm"></span>
            </div>

            <div className="dropdown mt-2 text-[14px] font-medium cursor-pointer select-none">
              <div className="flex flex-col leading-4">
                <span className="ml-3">SHOP BY</span>
                <div className="flex items-center gap-1">
                  <span>CATEGORIES</span>
                  <RiArrowDropDownLine className="text-xl" />
                </div>
              </div>
            </div>
          </div>

          {/* Center Navigation Links */}
          <div className="relative w-full overflow-x-auto z-10">
            <div className="flex gap-6 mt-3 text-sm min-w-max px-2 sm:px-4 md:px-6 relative">
              <a href="#" className="hover:text-[#ff5252]">
                Home
              </a>
              {menuItems.map((item, idx) => (
                <div
                  key={idx}
                  className="relative"
                  ref={(el) => (dropdownRefs.current[idx] = el)}
                  onMouseEnter={() => handleMouseEnter(idx)}
                  onMouseLeave={() =>
                    window.innerWidth >= 1024 && setDropdownOpen(null)
                  }
                >
                  <button className="hover:text-[#ff5252] focus:outline-none">
                    {item.title}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right Section */}
          <div className="hidden lg:flex items-start gap-2 mt-3 ml-6 text-sm">
            <div className="text-xl mt-1">
              <IoRocketOutline />
            </div>
            <div className="flex flex-col leading-4">
              <span className="font-medium">Free</span>
              <span>International Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Shared Dropdown (Desktop Only) */}
      {dropdownOpen !== null &&
        menuItems[dropdownOpen]?.subcategories && (
          <div
            className="hidden lg:block absolute bg-white text-black rounded-md shadow-lg z-[200] min-w-[180px] p-2"
            style={{
              top: `${dropdownPosition.top}px`,
              left: `${dropdownPosition.left}px`,
            }}
            onMouseLeave={() => setDropdownOpen(null)}
            onMouseEnter={() => setDropdownOpen(dropdownOpen)}
          >
            {menuItems[dropdownOpen].subcategories.map((sub, i) => (
              <div key={i} className="group relative">
                <a
                  href="#"
                  className="block px-3 py-2 text-sm hover:text-[#ff5252]"
                >
                  {sub.title}
                </a>
                <div className="absolute left-full top-0 hidden group-hover:block bg-white text-black min-w-[160px] p-2 rounded-md shadow-md">
                  {sub.items.map((el, j) => (
                    <a
                      key={j}
                      href="#"
                      className="block px-3 py-2 text-sm hover:text-[#ff5252]"
                    >
                      {el}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
    </>
  );
}
