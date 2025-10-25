import React from 'react'
import { TbTruckDelivery, TbCreditCardPay } from "react-icons/tb";
import { FaFacebookF, FaInstagram, FaYoutube, FaPinterestP } from "react-icons/fa";

import { PiKeyReturnThin } from "react-icons/pi";
import { TfiGift } from "react-icons/tfi";
import { BiSupport } from "react-icons/bi";
import { IoChatboxOutline } from "react-icons/io5";

export default function Footer() {
   return (
      <div>
         {/* Top Icon Row */}
         <div className="footer flex overflow-x-auto gap-6 justify-start md:justify-center text-center py-9 px-6 border-b border-gray-300 bg-gray-100">
            {[
               { icon: <TbTruckDelivery />, title: 'Free Shipping', desc: 'For all Orders Over $100' },
               { icon: <PiKeyReturnThin />, title: '30 Days Returns', desc: 'For an Exchange Product' },
               { icon: <TbCreditCardPay />, title: 'Secure Payment', desc: 'Payment Cards Accepted' },
               { icon: <TfiGift />, title: 'Special Gifts', desc: 'Our First Product Order' },
               { icon: <BiSupport />, title: '24/7 Support', desc: 'Contact us Anytime' }
            ].map((item, i) => (
               <div key={i} className="min-w-[150px] flex-shrink-0">
                  <div className="text-5xl hover:-translate-y-2 hover:text-[#ff5252] transition-transform duration-300 cursor-pointer flex justify-center">
                     {item.icon}
                  </div>
                  <h1 className="font-bold">{item.title}</h1>
                  <p className="text-[12px]">{item.desc}</p>
               </div>
            ))}
         </div>

        {/* Bottom Footer Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[30%_40%_30%] gap-6 px-6 py-10 border border-gray-300 bg-gray-100">

  {/* Contact Us */}
  <div className="lg:border-r-1 lg:border-gray-300 lg:pr-6">
    <h1 className='text-[18px] font-bold mb-2'>Contact us</h1>
    <p className='text-[13px] mb-1'>Classyshop - Mega Super Store</p>
    <p>507-Union Trade Centre France</p>
        <div className='space py-5'></div>

    <p className='text-[13px] mb-1 hover:text-[#ff5252] cursor-pointer '>domain@yourcompany.com</p>
    <p className='text-[22px] mb-2 text-[#ff5252] font-semibold'>(+92) 326 6618262</p>
    <div className="flex items-center gap-1">
      <IoChatboxOutline className='text-[40px] text-[#ff5252]' />
      <div>
 <h1 className='font-semibold'>Online Chat   </h1>
            <h1 className='font-semibold'> Get Expert Help</h1>
      </div>
     

    </div>
  </div>

  {/* Product and Company Links */}
  <div className="grid grid-cols-2 gap-4 text-sm lg:px-6">
    {/* Products Column */}
    <div>
      <h1 className='text-[18px] font-bold mb-3'>Products</h1>
      <div className="flex flex-col gap-2">
        <a href="#" className='hover:text-[#ff5252]'>Prices drop</a>
        <a href="#" className='hover:text-[#ff5252]'>New products</a>
        <a href="#" className='hover:text-[#ff5252]'>Best sales</a>
        <a href="#" className='hover:text-[#ff5252]'>Contact us</a>
        <a href="#" className='hover:text-[#ff5252]'>Sitemap</a>
        <a href="#" className='hover:text-[#ff5252]'>Stores</a>
      </div>
    </div>

    {/* Our Company Column */}
    <div>
      <h1 className='text-[18px] font-bold mb-3'>Our Company</h1>
      <div className="flex flex-col gap-2">
        <a href="#" className='hover:text-[#ff5252]'>Delivery</a>
        <a href="#" className='hover:text-[#ff5252]'>Legal Notice</a>
        <a href="#" className='hover:text-[#ff5252]'>Terms and conditions of use</a>
        <a href="#" className='hover:text-[#ff5252]'>About us</a>
        <a href="#" className='hover:text-[#ff5252]'>Secure payment</a>
        <a href="#" className='hover:text-[#ff5252]'>Login</a>
      </div>
    </div>
  </div>

  {/* Newsletter */}
  <div className='w-80'>
    <h1 className='text-[18px] font-bold mb-2'>Subscribe to newsletter</h1>
    <p className='text-[13px] mb-3'>Subscribe to our latest newsletter to get news about special discounts.</p>
    <input
      type="text"
      placeholder="Enter email..."
      className='border border-gray-300 px-2 py-1 w-full mb-2 rounded-sm text-sm py-3'
    />
    <button className='bg-[#ff5252] text-white px-4 py-1 rounded-sm text-sm hover:bg-black px-8 py-3'>
      Subscribe
    </button>
    <div className="flex items-start gap-2 mt-4 text-sm">
  <input
    type="checkbox"
    id="terms"
    className="mt-1 w-5 h-5 accent-[#ff5252] "
  />
  <label htmlFor="terms" className="text-gray-700">
    I agree to the <a href="#" className="text-[#ff5252] underline hover:text-[#e04545]">terms and conditions</a> and the <a href="#" className="text-[#ff5252] underline hover:text-[#e04545]">privacy policy</a>.
  </label>
</div>

  </div>
</div>

<div className="footer bg-white text-center text-sm text-gray-500 py-4 px-4">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">

    {/* Social Icons */}
    <div className="flex justify-center md:justify-start">
      <div className="flex gap-4">
        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#3b5998] text-xl">
          <FaFacebookF />
        </a>
        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#E1306C] text-xl">
          <FaInstagram />
        </a>
        <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#FF0000] text-xl">
          <FaYoutube />
        </a>
        <a href="https://www.pinterest.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#BD081C] text-xl">
          <FaPinterestP />
        </a>
      </div>
    </div>

    {/* Center Text */}
    <div className="text-center">
      <p className="text-sm text-gray-500">© 2025 - Ecommerce Template by <span className="font-semibold">Muzamil</span></p>
    </div>

    {/* Payment Icons */}
    <div className="flex justify-center md:justify-end">
      <div className="flex flex-wrap gap-2">
        <img src="visa.png" alt="Visa" className="w-9 h-8" />
        <img src="carte_bleue.png" alt="Carte Bleue" className="w-9 h-8" />
        <img src="master_card.png" alt="MasterCard" className="w-9 h-8" />
        <img src="american_express.png" alt="Amex" className="w-9 h-8" />
        <img src="paypal.png" alt="PayPal" className="w-9 h-8" />
      </div>
    </div>

  </div>
</div>

      </div>
   )
}
