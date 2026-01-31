'use client';
import { useCart } from '@/context/CartContext';

export default function CartItem() {
  const { cart, addToCart, removeFromCart, deleteFromCart } = useCart();

  return (
    <div className="p-4 bg-white shadow-md rounded-lg">
      <h2 className="text-[#0c1f3d] font-black uppercase mb-4 border-b pb-2">Your Items</h2>
      {cart.map((item) => (
        <div key={item.id} className="flex items-center justify-between py-4 border-b last:border-0">
          <div className="flex items-center gap-4">
            <img src={item.img} alt={item.name} className="w-12 h-12 object-contain bg-gray-50 p-1" />
            <div>
              <h4 className="text-[#0c1f3d] text-xs font-black uppercase">{item.name}</h4>
              
              <div className="flex items-center mt-2 border border-gray-300 rounded w-max overflow-hidden">
                {/* MINUS BUTTON */}
                <button 
                  onClick={() => removeFromCart(item.id)} 
                  className="px-2 py-1 bg-gray-100 hover:bg-gray-200"
                >-</button>
                
                <span className="px-3 text-xs font-bold">{item.quantity}</span>
                
                {/* PLUS BUTTON */}
                <button 
                  onClick={() => addToCart(item)} 
                  className="px-2 py-1 bg-gray-100 hover:bg-gray-200"
                >+</button>
              </div>
            </div>
          </div>

          {/* COMPLETE DELETE ICON */}
          <button 
            onClick={() => deleteFromCart(item.id)}
            className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
            title="Remove from cart"
          >
            <span className="text-xl">🗑️</span> 
          </button>
        </div>
      ))}
    </div>
  );
}