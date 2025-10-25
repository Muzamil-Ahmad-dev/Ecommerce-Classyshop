import React from "react";
import ProductCart from "../../components/layout/Products/productCard/ProductCard";
import ProductCard from "../../components/layout/Products/productCard/ProductCard";
import ProductCarousel from "../../components/layout/Products/productCarousel/ProductCarousel";
import Banner from "../../components/layout/Products/banner/Banner";
import ProductsNav from "../../components/layout/Products/productsNav/ProductsNav";
export default function HomeSection() {
  return (
    <div className="w-full">
      {/* ✅ Top Image Slider */}
      <div className="w-full overflow-hidden">
        <img
          src="image.png"
          alt="Banner"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* ✅ Featured Products Section */}
      <div className="mt-6 px-4">
        <h2 className="text-lg font-semibold mb-3">Featured Products</h2>

        {/* Horizontal scroll layout */}
        <div className="flex overflow-x-auto gap-4 scrollbar-hide pb-2 lg:pl-20">
          {/* Product 1 */}
          <div className="min-w-[120px] bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex flex-col items-center hover:shadow-md">
            <div className="w-full h-[80px] rounded overflow-hidden flex items-center justify-center bg-gray-50">
              <img
                src="product1.png"
                alt="Product 1"
                className="h-full object-contain transition-transform duration-300 hover:scale-110"
              />
            </div>
            <p className="mt-2 text-sm text-center font-medium text-gray-700 truncate w-full">
              Product 1
            </p>
          </div>

          {/* Product 2 */}
          <div className="min-w-[120px] bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex flex-col items-center hover:shadow-md">
            <div className="w-full h-[80px] rounded overflow-hidden flex items-center justify-center bg-gray-50">
              <img
                src="product2.png"
                alt="Product 2"
                className="h-full object-contain transition-transform duration-300 hover:scale-110"
              />
            </div>
            <p className="mt-2 text-sm text-center font-medium text-gray-700 truncate w-full">
              Product 2
            </p>
          </div>

          {/* Product 3 */}
          <div className="min-w-[120px] bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex flex-col items-center hover:shadow-md">
            <div className="w-full h-[80px] rounded overflow-hidden flex items-center justify-center bg-gray-50">
              <img
                src="product3.png"
                alt="Product 3"
                className="h-full object-contain transition-transform duration-300 hover:scale-110"
              />
            </div>
            <p className="mt-2 text-sm text-center font-medium text-gray-700 truncate w-full">
              Product 3
            </p>
          </div>

          {/* Product 4 */}
          <div className="min-w-[120px] bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex flex-col items-center hover:shadow-md">
            <div className="w-full h-[80px] rounded overflow-hidden flex items-center justify-center bg-gray-50">
              <img
                src="product4.png"
                alt="Product 4"
                className="h-full object-contain transition-transform duration-300 hover:scale-110"
              />
            </div>
            <p className="mt-2 text-sm text-center font-medium text-gray-700 truncate w-full">
              Product 4
            </p>
          </div>

          {/* Product 5 */}
          <div className="min-w-[120px] bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex flex-col items-center hover:shadow-md">
            <div className="w-full h-[80px] rounded overflow-hidden flex items-center justify-center bg-gray-50">
              <img
                src="product5.png"
                alt="Product 5"
                className="h-full object-contain transition-transform duration-300 hover:scale-110"
              />
            </div>
            <p className="mt-2 text-sm text-center font-medium text-gray-700 truncate w-full">
              Product 5
            </p>
          </div>

          {/* Product 6 */}
          <div className="min-w-[120px] bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex flex-col items-center hover:shadow-md">
            <div className="w-full h-[80px] rounded overflow-hidden flex items-center justify-center bg-gray-50">
              <img
                src="product6.png"
                alt="Product 6"
                className="h-full object-contain transition-transform duration-300 hover:scale-110"
              />
            </div>
            <p className="mt-2 text-sm text-center font-medium text-gray-700 truncate w-full">
              Product 6
            </p>
          </div>

          {/* Product 7 */}
          <div className="min-w-[120px] bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex flex-col items-center hover:shadow-md">
            <div className="w-full h-[80px] rounded overflow-hidden flex items-center justify-center bg-gray-50">
              <img
                src="product7.png"
                alt="Product 7"
                className="h-full object-contain transition-transform duration-300 hover:scale-110"
              />
            </div>
            <p className="mt-2 text-sm text-center font-medium text-gray-700 truncate w-full">
              Product 7
            </p>
          </div>

          {/* Product 8 */}
          <div className="min-w-[120px] bg-white rounded-xl shadow-sm border border-gray-100 p-2 flex flex-col items-center hover:shadow-md">
            <div className="w-full h-[80px] rounded overflow-hidden flex items-center justify-center bg-gray-50">
              <img
                src="product8.png"
                alt="Product 8"
                className="h-full object-contain transition-transform duration-300 hover:scale-110"
              />
            </div>
            <p className="mt-2 text-sm text-center font-medium text-gray-700 truncate w-full">
              Product 8
            </p>
          </div>
        </div>
      </div>

      {/* ✅ Product Sections */}
     
      <div className="ml-2">
        <ProductsNav/>
        <ProductCart />
      </div>

      <div className="carousel">
        <ProductCarousel />
      </div>

      <div className="banner">
        <Banner />
      </div>
    </div>
  );
}
