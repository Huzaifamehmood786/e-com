import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart } = useAppContext();

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const shipping = 0; // FREE
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Main Cart Area */}
          <div className="flex-[2]">
            <div className="flex items-end justify-between mb-12 border-b border-gray-100 pb-6">
              <h1 className="text-5xl font-black tracking-tighter uppercase">Cart</h1>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">
                {cart.length} items in your bag
              </p>
            </div>

            {cart.length === 0 ? (
              <div className="py-20 text-center space-y-6">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto">
                  <ShoppingBag size={40} className="text-gray-300" />
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tighter uppercase mb-2">Your cart is empty</h3>
                  <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Looks like you haven't added anything yet</p>
                </div>
                <Link to="/categories" className="inline-block bg-black text-white px-12 py-5 font-black text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors mt-4">
                  Go Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-8">
                <AnimatePresence mode="popLayout">
                  {cart.map((item, idx) => (
                    <motion.div
                      key={`${item.id}-${idx}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      className="flex flex-col sm:flex-row gap-8 items-start sm:items-center py-8 border-b border-gray-50"
                    >
                      <div className="w-32 aspect-[3/4] bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 mb-1">{item.category}</p>
                            <h4 className="text-xl font-bold text-gray-900 leading-tight">{item.name}</h4>
                            <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider">
                              Size: {item.size || 'M'} / Color: {item.color || 'Onyx'}
                            </p>
                          </div>
                          <span className="text-xl font-black">${item.price}</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 bg-gray-50 rounded-xl px-4 py-2 border border-gray-100">
                            <button className="text-gray-400 hover:text-black transition-colors"><Minus size={16} /></button>
                            <span className="text-sm font-black w-6 text-center">1</span>
                            <button className="text-gray-400 hover:text-black transition-colors"><Plus size={16} /></button>
                          </div>
                          
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-red-500 hover:text-red-600 transition-colors"
                          >
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <div className="flex-1">
            <div className="bg-gray-50 rounded-3xl p-10 sticky top-32 space-y-8 border border-gray-100">
              <h3 className="text-2xl font-black tracking-tighter uppercase border-b border-gray-200 pb-6">Summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-gray-500">
                  <span>Subtotal</span>
                  <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-gray-500">
                  <span>Shipping</span>
                  <span className="text-green-600">FREE</span>
                </div>
                <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-gray-500">
                  <span>Tax (EST. 8%)</span>
                  <span className="text-gray-900">${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-200 flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Total Amount</p>
                  <span className="text-4xl font-black text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4">
                <button className="w-full bg-black text-white py-6 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:bg-gray-800 active:scale-95 transition-all flex items-center justify-center gap-4 group">
                  Secure Checkout <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
                <div className="flex items-center justify-center gap-6 pt-4">
                   <div className="flex flex-col items-center gap-1 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                      <ShieldCheck size={24} />
                      <span className="text-[8px] font-black uppercase">Secure</span>
                   </div>
                   <div className="flex flex-col items-center gap-1 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                      <Truck size={24} />
                      <span className="text-[8px] font-black uppercase">Fast</span>
                   </div>
                   <div className="flex flex-col items-center gap-1 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                      <RefreshCw size={24} />
                      <span className="text-[8px] font-black uppercase">Returns</span>
                   </div>
                </div>
              </div>

              {/* Promo Code */}
              <div className="pt-6">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Promo Code</p>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="ENTER CODE" 
                    className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-widest focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
                  />
                  <button className="bg-white border-2 border-black px-6 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

import { ShoppingBag } from 'lucide-react';
export default Cart;
