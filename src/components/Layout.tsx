import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import Navbar from './Navbar';
import BottomNav from './BottomNav';
import { ShoppingBag, Star, ShieldCheck, Truck } from 'lucide-react';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-indigo-100">
      <Navbar />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Modern Footer for Desktop */}
      <footer className="bg-gray-900 text-white pt-20 pb-10 mt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <Link to="/" className="text-3xl font-black tracking-tighter flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
                <span>VANTAGE</span>
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                Premium essentials for the modern lifestyle. Carefully curated, sustainably sourced, and designed to last.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Shop</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><Link to="/categories" className="hover:text-white transition-colors">Men's Collection</Link></li>
                <li><Link to="/categories" className="hover:text-white transition-colors">New Arrivals</Link></li>
                <li><Link to="/categories" className="hover:text-white transition-colors">Best Sellers</Link></li>
                <li><Link to="/categories" className="hover:text-white transition-colors">Accessories</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Support</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><Link to="#" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Shipping Policy</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-6">Join our list for exclusive releases and 10% off your first order.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-white/10 border border-white/10 rounded-lg px-4 py-2 text-sm flex-1 outline-none focus:border-indigo-500 transition-colors"
                />
                <button className="bg-indigo-600 px-4 py-2 rounded-lg font-bold text-sm">Join</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-white/5">
            <div className="flex items-center gap-3 text-gray-400">
              <Truck size={20} className="text-indigo-500" />
              <span className="text-xs font-bold uppercase tracking-wider">Free Shipping</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <ShieldCheck size={20} className="text-indigo-500" />
              <span className="text-xs font-bold uppercase tracking-wider">Secure Payment</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <Star size={20} className="text-indigo-500" />
              <span className="text-xs font-bold uppercase tracking-wider">Premium Quality</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <ShoppingBag size={20} className="text-indigo-500" />
              <span className="text-xs font-bold uppercase tracking-wider">Easy Returns</span>
            </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-[10px] uppercase tracking-widest">
              © 2024 VANTAGE COLLECTIVE. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-8 text-gray-500 text-[10px] uppercase tracking-widest font-bold">
              <Link to="#" className="hover:text-white">Privacy Policy</Link>
              <Link to="#" className="hover:text-white">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Mobile Bottom Nav */}
      <BottomNav />
    </div>
  );
};

export default Layout;
