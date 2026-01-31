'use client';
import { useCart } from '@/context/CartContext';

const productList = [
  { id: 1, name: 'Precision Bearings', img: 'https://media.istockphoto.com/id/2155723194/photo/group-of-ball-and-roller-bearings.jpg?s=2048x2048&w=is&k=20&c=QD3C2y0L2ZcFgQEc1TOaO31x6pex1dsF5KypnNbirwg=' },
  { id: 2, name: 'Deep Groove Bearings', img: 'https://media.istockphoto.com/id/172329843/photo/bearings.jpg?s=2048x2048&w=is&k=20&c=R0ExpoWUP6KGE7__zUbwk-NsbVPWtvbYknGrI9GSyfA=' },
  { id: 3, name: 'Taper Roller Bearings', img: 'https://media.istockphoto.com/id/1425519102/photo/roller-bearing-on-a-black-background.jpg?s=2048x2048&w=is&k=20&c=hYPkX9CPnehf7L_U7ExKz8iSpsU6JYpV2-C92lWrxlU=' },
  { id: 4, name: 'Spherical Roller Bearings', img: 'https://media.istockphoto.com/id/521230407/photo/group-of-bearings-isolated.jpg?s=1024x1024&w=is&k=20&c=p1hMKZibRaBsQ8GUAi43YjYHHCxZCpihVk7TsZYcrDw=' },
  { id: 5, name: 'Maintenance Tools', img: 'https://images.unsplash.com/photo-1765518440022-10242cc86895?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 6, name: 'Dow Corning Products', img: 'https://www.qualitybearingsonline.ca/_next/image/?url=https%3A%2F%2Fstorage.googleapis.com%2Fs.mkswft.com%2FRmlsZTphZDM4YjgwOC1iN2M1LTQzMmQtOTVkNi0xMzA3NWIxZTcxZGQ%3D%2Fdow.jpg&w=256&q=75' },
  { id: 7, name: 'Kluber Products', img: 'https://www.qualitybearingsonline.ca/_next/image/?url=https%3A%2F%2Fstorage.googleapis.com%2Fs.mkswft.com%2FRmlsZToxOTA3MmM2OC04ZWZhLTQ4MzUtYTFhOC00NTMzODI5ZDEyMDc%3D%2FKluber%2520Lubricant%27s.png&w=256&q=75' },
  { id: 8, name: 'Shell Lubricants', img: 'https://www.qualitybearingsonline.ca/_next/image/?url=https%3A%2F%2Fstorage.googleapis.com%2Fs.mkswft.com%2FRmlsZTpkMGIwMDMwMC03MjliLTQwZWMtYjc0OC1kMGNmYzc0ODU0ZTI%3D%2Fshell.jpg&w=256&q=75' },
  { id: 9, name: 'Molykote Greases', img: 'https://www.qualitybearingsonline.ca/_next/image/?url=https%3A%2F%2Fstorage.googleapis.com%2Fs.mkswft.com%2FRmlsZTo4YzA4Y2FiNi1iMjE2LTRhODUtODdlNi00ZWQ5ZWZhNzg1ZTU%3D%2FPaste.jpg&w=256&q=75' },
  { id: 10, name: 'SKF Lubricants', img: 'https://www.qualitybearingsonline.ca/_next/image/?url=https%3A%2F%2Fstorage.googleapis.com%2Fs.mkswft.com%2FRmlsZToyNzcxNWVjYy0zYzYxLTQ2MzktOGNlYS1kYjM2YTM1MDJlMDI%3D%2Fskf%2520grease.jpg&w=256&q=75' },
];

export default function ProductCard() {
  const { addToCart, removeFromCart, cart } = useCart();

  return (
    <div className="max-w-[1400px] mx-auto px-10">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-12 gap-y-20">
        {productList.map((item) => {
          const qty = cart?.find(c => c.id === item.id)?.quantity || 0;
          return (
            <div key={item.id} className="flex flex-col items-center">
              <div className="w-[180px] h-[140px] flex items-center justify-center mb-6 bg-white border border-gray-100 rounded shadow-sm overflow-hidden">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-[#0c1f3d] text-[17px] font-black text-center uppercase leading-tight mb-6 min-h-[44px] flex items-center justify-center">
                {item.name}
              </h3>
              <div className="flex items-center border-2 border-[#0c1f3d] rounded-sm bg-white overflow-hidden">
                <button onClick={() => removeFromCart(item.id)} className="px-4 py-1 text-[#0c1f3d] font-bold border-r-2 border-[#0c1f3d] hover:bg-gray-100">-</button>
                <span className="px-5 py-1 text-[#0c1f3d] font-black min-w-[40px] text-center">{qty}</span>
                <button onClick={() => addToCart(item)} className="px-4 py-1 bg-[#0c1f3d] text-white font-bold hover:bg-black">+</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}