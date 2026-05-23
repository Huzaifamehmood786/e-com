import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, addToCart } = useAppContext();

  return (
    <div className="pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-end justify-between mb-16 border-b border-gray-100 pb-8">
          <div>
            <h1 className="text-5xl font-black tracking-tighter uppercase mb-2">Wishlist</h1>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">
              Saved items you're keeping an eye on
            </p>
          </div>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">
            {wishlist.length} Items
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="py-32 text-center space-y-8 max-w-md mx-auto">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart size={40} className="text-gray-200" />
            </div>
            <div>
              <h3 className="text-3xl font-black tracking-tighter uppercase mb-3">Your list is empty</h3>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] leading-relaxed">
                Save your favorite items here to keep track of them and get notified about price drops.
              </p>
            </div>
            <Link to="/categories" className="inline-block bg-black text-white px-12 py-5 font-black text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors shadow-2xl">
              Start Exploring
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            <AnimatePresence mode="popLayout">
              {wishlist.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group relative"
                >
                  <div className="relative aspect-[3/4] bg-gray-50 rounded-3xl overflow-hidden mb-6">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    />
                    
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                       <button 
                         onClick={() => {
                           addToCart(item);
                           removeFromWishlist(item.id);
                         }}
                         className="w-full bg-white text-black py-4 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-2xl"
                       >
                         <ShoppingBag size={16} /> Move to Bag
                       </button>
                    </div>

                    <button 
                      onClick={() => removeFromWishlist(item.id)}
                      className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-md rounded-xl text-red-500 shadow-lg hover:bg-white transition-colors"
                    >
                      <Heart size={20} className="fill-current" />
                    </button>
                  </div>

                  <div className="space-y-1 px-2">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">{item.category}</p>
                    <div className="flex justify-between items-start gap-4">
                      <h4 className="font-bold text-lg leading-tight group-hover:text-indigo-600 transition-colors">{item.name}</h4>
                      <div className="text-right">
                        <span className="font-black text-lg text-gray-900">${item.price}</span>
                        {item.originalPrice && (
                          <p className="text-[10px] text-gray-400 line-through font-bold">${item.originalPrice}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-green-600">In Stock</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Suggested Section */}
        {wishlist.length > 0 && (
          <div className="mt-40 border-t border-gray-100 pt-20">
             <div className="flex justify-between items-end mb-12">
               <div>
                  <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">Recommended for you</h2>
                  <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Based on your saved items</p>
               </div>
               <Link to="/categories" className="flex items-center gap-2 text-sm font-black uppercase tracking-widest hover:text-indigo-600 transition-colors">
                  View Shop <ArrowRight size={16} />
               </Link>
             </div>
             {/* Simple grid placeholder */}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40">
                {[1,2,3,4].map(i => (
                  <div key={i} className="aspect-[3/4] bg-gray-100 rounded-3xl" />
                ))}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
