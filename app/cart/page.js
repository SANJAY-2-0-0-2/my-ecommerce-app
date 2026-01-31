'use client';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function CartPage() {
  const { cart, addToCart, removeFromCart, deleteFromCart } = useCart();

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-4">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-sm border border-gray-200">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-200 bg-[#0c1f3d]">
          <h1 className="text-white text-2xl font-[1000] uppercase tracking-tight">
            Your Industrial Cart
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="p-20 text-center">
            <p className="text-gray-500 text-lg mb-8">No products selected for your inventory.</p>
            <Link href="/" className="inline-block bg-[#bda355] text-white px-10 py-4 font-black uppercase tracking-widest hover:bg-[#a68d45] transition-all">
              Go Back to Products
            </Link>
          </div>
        ) : (
          <div className="p-8">
            {/* Table Header (Hidden on Mobile) */}
            <div className="hidden md:grid grid-cols-12 gap-4 border-b pb-4 mb-6 text-[#0c1f3d] font-black uppercase text-xs tracking-widest">
              <div className="col-span-6">Product Details</div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-3 text-right">Actions</div>
            </div>

            {/* Product Rows */}
            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center border-b border-gray-100 pb-6 last:border-0">
                  
                  {/* Image and Name (Column 1) */}
                  <div className="col-span-1 md:col-span-6 flex items-center gap-6">
                    <div className="relative w-full aspect-square bg-white border border-gray-200 rounded-lg overflow-hidden flex items-center justify-center p-4">
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="max-w-full max-h-full w-auto h-auto object-contain block mx-auto" 
                      />
                    </div>
                    <h3 className="text-[#0c1f3d] font-black uppercase text-sm md:text-base leading-tight">
                      {item.name}
                    </h3>
                  </div>

                 
                  <div className="col-span-1 md:col-span-3 flex justify-center">
                    <div className="flex items-center border-2 border-[#0c1f3d] rounded-sm bg-white overflow-hidden h-10">
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="px-4 h-full bg-gray-50 hover:bg-gray-200 text-[#0c1f3d] font-bold border-r-2 border-[#0c1f3d] transition-colors"
                      >
                        -
                      </button>
                      <span className="px-6 font-black text-[#0c1f3d] min-w-[50px] text-center">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => addToCart(item)}
                        className="px-4 h-full bg-[#0c1f3d] text-white font-bold hover:bg-[#1a3a6b] transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Delete Button (Column 3) */}
                  <div className="col-span-1 md:col-span-3 flex justify-end">
                    <button 
                      onClick={() => deleteFromCart(item.id)}
                      className="group flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded hover:bg-red-600 hover:text-white transition-all duration-200"
                    >
                      <span className="text-lg">🗑️</span>
                      <span className="text-[10px] font-black uppercase tracking-tighter">Delete</span>
                    </button>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}