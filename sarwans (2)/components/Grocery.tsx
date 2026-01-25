
import React, { useState } from 'react';
import { MOCK_GROCERY, APP_NAME } from '../constants';

const Grocery: React.FC = () => {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div className="space-y-8">
      <div className="bg-green-600 rounded-3xl p-8 text-white flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl font-extrabold mb-2">{APP_NAME} Grocery</h2>
          <p className="text-green-100 text-lg mb-6 max-w-md">24/7 Delivery in Narnaul. Get fresh essentials delivered to your doorstep in minutes!</p>
          <div className="flex gap-4">
            <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium border border-white/30">⚡ Express Delivery</span>
            <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium border border-white/30">🥬 Fresh Farm Picked</span>
          </div>
        </div>
        <div className="relative z-10 bg-white p-6 rounded-2xl text-green-800 shadow-2xl text-center min-w-[200px]">
          <div className="text-4xl mb-2">🛒</div>
          <div className="text-xl font-bold">{cartCount} Items</div>
          <button className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg font-bold w-full hover:bg-green-700 transition-all">Checkout</button>
        </div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-green-400/30 rounded-full blur-3xl"></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {MOCK_GROCERY.map(item => (
          <div key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:shadow-lg transition-all">
            <div className="aspect-square relative overflow-hidden">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded text-[10px] font-bold text-slate-500 uppercase">{item.category}</div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-slate-800 text-sm mb-1 truncate">{item.name}</h3>
              <div className="flex items-center justify-between mt-3">
                <span className="text-lg font-bold text-slate-900">₹{item.price}</span>
                <button 
                  onClick={() => setCartCount(prev => prev + 1)}
                  className="bg-indigo-50 text-indigo-600 w-8 h-8 rounded-full flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Grocery;
