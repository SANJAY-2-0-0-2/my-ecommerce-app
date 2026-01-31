export default function Footer() {
  return (
    <footer className="w-full">
      {/* Subscribe Section */}
      <div className="bg-[#1a2b49] text-[#faf8f7] py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <h2 className="text-2xl font-black  italic">Subscribe Today</h2>
            <p className="text-sm">Be the first to know about exclusive deals and new products.</p>
          </div>
          <div className="flex justify-center w-full md:w-auto">
            <input type="text" className="px-4 py-2 w-full md:w-80 text-black outline-none" placeholder="Your email address" />
            <button className="bg-[#bda355] px-6 py-2 font-black uppercase text-sm">Subscribe</button>
          </div>
        </div>
      </div>

      {/* Main Footer*/}
      <div className="bg-[#111111] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-bold text-lg mb-4">Quality Bearings Online Ltd</h3>
            <p className="text-gray-400 text-sm">Canada - 438 800 2658</p>
            <p className="font-bold mt-4 cursor-pointer hover:underline text-white">Contact Us</p>
          </div>
          <div>
            <h3 className="font-bold text-xs tracking-widest uppercase mb-4 text-white">Navigate</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li className="hover:text-white cursor-pointer">• Home</li>
              <li className="hover:text-white cursor-pointer">• About Us</li>
              <li className="hover:text-white cursor-pointer">• Delivery Information</li>
              <li className="hover:text-white cursor-pointer">• Privacy Policy</li>
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <div className="bg-gray-800 p-4 text-center rounded text-gray-400 italic">Trusted Industry Partner</div>
            <p className="font-bold uppercase text-xs text-white">Follow Us on Social Media</p>
          </div>
        </div>
      </div>
    </footer>
  );
}