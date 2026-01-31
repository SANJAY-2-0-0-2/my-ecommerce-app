import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';


export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      
      {/* 1. Header Section */}
      <div className="w-full py-10 border-b border-gray-100">
        <h1 className="text-[#0c1f3d] text-3xl md:text-4xl font-[1000] text-center uppercase tracking-tight">
          Industry Leading Bearings Supplier
        </h1>
      </div>

      {/* 2. Intro Text Section */}
      <div className="max-w-[1100px] mx-auto text-center mt-12 mb-16 px-10">
        <p className="text-[15px] text-[#444] leading-relaxed font-medium">
          Whatever bearing, adhesive, lubricant or grease you are after at Quality Bearings Online we are bound to stock it. 
          As a leading bearings supplier we offer products from trusted industry manufacturers. 
          Discover some of our top product categories below.
        </p>
      </div>

      {/* 3. The Product Card Section */}
      <ProductCard />

      <div className="pb-24"></div>
      <Footer />
    </main>
  );
}