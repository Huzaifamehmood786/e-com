import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data';
import { useAppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';

const Home = () => {
  const { addToWishlist, isInWishlist } = useAppContext();

  const categories = [
    { name: 'Apparel', icon: '👕', desc: 'Modern fit' },
    { name: 'Footwear', icon: '👟', desc: 'Urban style' },
    { name: 'Bags', icon: '👜', desc: 'Carry all' },
    { name: 'Timepieces', icon: '⌚', desc: 'Precision' },
    { name: 'Optics', icon: '🕶️', desc: 'Clear view' },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] overflow-hidden bg-gray-50 flex items-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              Spring / Summer 2024
            </span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
              UNAPOLOGETIC <br /> STYLE.
            </h1>
            <p className="text-lg text-gray-200 mb-10 max-w-md leading-relaxed">
              Define your own narrative with our latest collection of premium essentials. Crafted for those who lead, not follow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/categories" className="bg-white text-black px-10 py-5 font-black text-sm uppercase tracking-widest hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-3">
                Shop Collection <ArrowRight size={18} />
              </Link>
              <button className="border border-white/30 backdrop-blur-md text-white px-10 py-5 font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-colors">
                View Lookbook
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((cat, i) => (
            <motion.div 
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="bg-gray-50 rounded-2xl p-8 mb-4 flex flex-col items-center justify-center text-4xl group-hover:bg-indigo-50 transition-colors duration-500 border border-transparent group-hover:border-indigo-100">
                <span className="group-hover:scale-110 transition-transform duration-500">{cat.icon}</span>
              </div>
              <h4 className="font-black text-xs uppercase tracking-widest text-center">{cat.name}</h4>
              <p className="text-[10px] text-gray-400 text-center uppercase tracking-wider mt-1">{cat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Product Highlight Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <h2 className="text-4xl font-black tracking-tighter mb-4">THE TRENDSETTERS</h2>
            <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">Curated selection of our most wanted pieces.</p>
          </div>
          <Link to="/categories" className="text-sm font-black uppercase tracking-widest border-b-2 border-indigo-600 pb-1">
            Browse All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map((product, i) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 rounded-lg mb-6">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <button 
                  onClick={() => addToWishlist(product)}
                  className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                >
                  <Heart size={18} className={isInWishlist(product.id) ? "fill-red-500 text-red-500" : "text-gray-900"} />
                </button>
                {product.originalPrice && (
                  <div className="absolute top-4 left-4 bg-indigo-600 text-white text-[10px] px-3 py-1 font-black uppercase tracking-widest">
                    Sale
                  </div>
                )}
                <div className="absolute inset-x-4 bottom-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                   <button className="w-full bg-black text-white py-4 font-black text-[10px] uppercase tracking-widest shadow-2xl">
                     Quick Add
                   </button>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">{product.category}</p>
                <h4 className="font-bold text-lg group-hover:text-indigo-600 transition-colors truncate">{product.name}</h4>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-black">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through font-bold">${product.originalPrice}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="px-4 md:px-8">
        <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden bg-gray-900 grid grid-cols-1 lg:grid-cols-2">
          <div className="p-12 md:p-20 flex flex-col justify-center text-white">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">JOIN THE <br /> COLLECTIVE.</h2>
            <p className="text-gray-400 text-lg mb-10 max-w-sm leading-relaxed">
              Experience the future of fashion. Get early access to drops and exclusive content only available to members.
            </p>
            <div>
              <button className="bg-indigo-600 text-white px-10 py-5 font-black text-sm uppercase tracking-widest hover:bg-indigo-500 transition-colors">
                Apply for Membership
              </button>
            </div>
          </div>
          <div className="relative h-64 lg:h-auto overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1000&auto=format" 
              alt="Promo" 
              className="w-full h-full object-cover grayscale opacity-60"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
