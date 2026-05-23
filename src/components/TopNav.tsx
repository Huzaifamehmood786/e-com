import { Menu, ShoppingCart } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const TopNav = ({ title = "BrightMart", showBack = false }: { title?: string, showBack?: boolean }) => {
  const { cart } = useAppContext();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 left-0 right-0 bg-white px-4 h-16 flex items-center justify-between z-40 border-b border-gray-50">
      <div className="flex items-center gap-3">
        {showBack ? (
          <button onClick={() => navigate(-1)} className="p-2 -ml-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
        ) : (
          <button className="p-2 -ml-2">
            <Menu size={24} className="text-gray-800" />
          </button>
        )}
        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
          {title}
        </h1>
      </div>
      
      <button 
        onClick={() => navigate('/cart')}
        className="relative p-2"
      >
        <ShoppingCart size={24} className="text-gray-800" />
        {cart.length > 0 && (
          <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
            {cart.length}
          </span>
        )}
      </button>
    </header>
  );
};

export default TopNav;
