import { Menu, ShoppingCart, Search, User, Heart } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const { cart, wishlist } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: 'Shop', path: '/categories' },
    { name: 'Collections', path: '/' },
    { name: 'Orders', path: '/orders' },
  ];

  return (
    <header className="sticky top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link to="/" className="text-2xl font-black tracking-tighter text-gray-900 flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
            <span>VANTAGE</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                  location.pathname === link.path ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2 gap-3 w-64 focus-within:ring-2 ring-indigo-100 transition-all">
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="bg-transparent text-sm outline-none w-full"
            />
          </div>

          <div className="flex items-center gap-1 md:gap-2">
            <button onClick={() => navigate('/wishlist')} className="p-2 text-gray-600 hover:bg-gray-50 rounded-full relative">
              <Heart size={22} className={wishlist.length > 0 ? "fill-red-500 text-red-500" : ""} />
              {wishlist.length > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />}
            </button>
            
            <button onClick={() => navigate('/cart')} className="p-2 text-gray-600 hover:bg-gray-50 rounded-full relative">
              <ShoppingCart size={22} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold border-2 border-white">
                  {cart.length}
                </span>
              )}
            </button>

            <button onClick={() => navigate('/profile')} className="p-2 text-gray-600 hover:bg-gray-50 rounded-full">
              <User size={22} />
            </button>

            <button className="md:hidden p-2 text-gray-600">
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
