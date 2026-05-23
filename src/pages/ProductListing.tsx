import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Heart, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data';
import { useAppContext } from '../context/AppContext';

const ProductListing = () => {
  const { addToWishlist, isInWishlist, addToCart } = useAppContext();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Shirts', 'T-Shirts', 'Winter', 'Accessories', 'Bags', 'Shoes'];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category.includes(activeCategory);
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pb-20 pt-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <h1 className="text-5xl font-black tracking-tighter mb-4 uppercase">
              {activeCategory === 'All' ? 'Our Collection' : activeCategory}
            </h1>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">
              Showing {filteredProducts.length} premium essentials for your wardrobe
            </p>
          </div>
          
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
             <div className="relative flex-1 sm:w-64">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
               <input 
                 type="text" 
                 placeholder="Search products..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full bg-gray-100 border-none rounded-xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
               />
             </div>
             <button className="flex items-center justify-center gap-3 bg-white border-2 border-gray-100 px-6 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:border-gray-200 transition-colors">
               <SlidersHorizontal size={18} /> Filters
             </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar mb-12 border-b border-gray-100 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                activeCategory === cat 
                  ? 'bg-black text-white shadow-xl shadow-black/10' 
                  : 'bg-white text-gray-400 hover:text-gray-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, i) => (
              <motion.div 
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 rounded-2xl mb-6">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  
                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <button 
                    onClick={() => addToWishlist(product)}
                    className="absolute top-4 right-4 p-3 bg-white rounded-xl shadow-lg translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 z-10"
                  >
                    <Heart size={20} className={isInWishlist(product.id) ? "fill-red-500 text-red-500" : "text-gray-900"} />
                  </button>

                  <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
                     <button 
                       onClick={() => addToCart(product)}
                       className="w-full bg-white text-black py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-2xl flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-colors"
                     >
                       <ShoppingBag size={18} /> Add to Cart
                     </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-4">
                    <h4 className="font-bold text-lg leading-tight group-hover:text-indigo-600 transition-colors">{product.name}</h4>
                    <span className="font-black text-lg">${product.price}</span>
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">{product.category}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="py-40 text-center space-y-4">
             <h3 className="text-3xl font-black tracking-tighter uppercase">No products found</h3>
             <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Try adjusting your filters or search terms</p>
             <button 
               onClick={() => {setActiveCategory('All'); setSearchQuery('');}}
               className="mt-6 inline-block bg-black text-white px-10 py-4 font-black text-xs uppercase tracking-widest"
             >
               Clear All
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListing;
