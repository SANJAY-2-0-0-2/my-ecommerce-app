'use client';
import { useCart } from '@/context/CartContext';

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  return (
    <button 
      onClick={() => addToCart(product)}
      className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-black text-lg hover:bg-[#0f172a] transition-all shadow-lg active:scale-95"
    >
      Add to Shopping Cart
    </button>
  );
}