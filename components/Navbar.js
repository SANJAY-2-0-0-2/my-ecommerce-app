'use client';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { AiOutlineShoppingCart, AiOutlineSearch, AiOutlineUser } from 'react-icons/ai';

export default function Navbar() {
  const { cart } = useCart();
  const totalItems = cart?.reduce((total, item) => total + item.quantity, 0) || 0;

  return (
    <header className="w-full font-sans bg-white border-none">
      
      <div className="bg-black text-white h-[45px] flex items-center">
        <div className="max-w-[1400px] mx-auto w-full px-10 flex justify-end items-center gap-[80px] text-[11px] font-bold uppercase tracking-widest">
          <Link href="#" className="no-underline text-white hover:text-[#bda355]">About Us</Link>
          <div className="flex items-center gap-2">Select Currency: <span className="text-gray-400">CAD ▾</span></div>
          <Link href="#" className="no-underline text-white hover:text-[#bda355]">Contact Us</Link>
          <span className="text-[#bda355] font-[1000] ml-10">CAN: 438 800 2658</span>
        </div>
      </div>

     
      <div className="max-w-[1400px] mx-auto w-full px-10 py-12 flex items-center justify-between mb-16">
        
        {/* LOGO */}
        <Link href="/" className="no-underline flex flex-col shrink-0">
          <span className="text-[32px] font-[1000] text-[#bda355] leading-none tracking-tighter">QUALITY BEARINGS</span>
          <span className="text-[#0c1f3d] font-bold text-[13px] tracking-[0.45em] mt-1">ONLINE</span>
        </Link>

        {/* SEARCH BAR */}
        <div className="flex-1 max-w-[550px] h-[52px] flex border-2 border-[#0c1f3d] rounded-sm mx-20">
          <input 
            type="text" 
            placeholder="Search by reference..." 
            className="w-full px-5 text-[14px] outline-none text-black bg-white"
          />
          <button className="bg-[#0c1f3d] text-white px-8 flex items-center justify-center">
            <AiOutlineSearch size={24} />
          </button>
        </div>

        
        <div className="flex items-center gap-16">
          {/* Sign In / Register Section */}
          <div className="flex items-center gap-5 cursor-pointer group">
            <AiOutlineUser size={45} className="text-gray-300 group-hover:text-[#0c1f3d]" />
            <div className="text-[12px] font-black leading-tight uppercase text-[#0c1f3d]">
              Sign In<br/><span className="text-gray-500 font-normal no-underline">Register</span>
            </div>
          </div>
          
          
          <Link href="/cart" className="no-underline flex items-center gap-4">
            {/* 1. Cart Logo */}
            <AiOutlineShoppingCart size={45} className="text-[#0c1f3d]" />
            
            {/* 2. Cart Text */}
            <span className="text-[15px] font-[500] uppercase text-[#0c1f3d] tracking-tighter">Cart</span>

            
            <div className="bg-white text-[#0c1f3d] border-2 border-[#0c1f3d] mx-40 rounded-full min-w-[32px] h-[32px] px-2 flex items-center justify-center font-black text-[14px] shadow-sm ml-2">
              {totalItems}
            </div>
          </Link>
        </div>
      </div>

      
      <nav className="bg-[#0c1f3d] h-[60px] flex items-center shadow-lg mt-12 mb-16">
        <div className="max-w-[1400px] mx-auto w-full px-10">
          {/* gap-[80px] is the secret to getting massive space between Brands and Ball Bearings */}
          <ul className="flex items-center gap-[80px] text-[15px] font-medium text-white tracking-normal list-none m-0 p-0">
            <li className="text-[#bda355] cursor-pointer whitespace-nowrap transition-all">
              Adhesives
            </li>
            <li className="text-[#bda355] cursor-pointer whitespace-nowrap transition-all">
              Brands
            </li>
            <li className="text-[#bda355] cursor-pointer whitespace-nowrap transition-all">
              Ball Bearings
            </li>
            <li className="text-[#bda355] cursor-pointer whitespace-nowrap transition-all">
              Roller Bearings
            </li>
            <li className="text-[#bda355] cursor-pointer whitespace-nowrap transition-all">
              Linear
            </li>
            <li className="text-[#bda355] cursor-pointer whitespace-nowrap font-bold">
              Oil Seals
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}