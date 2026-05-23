import { ChevronRight, Settings, Bell, Shield, HelpCircle, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAppContext();

  const menuItems = [
    { icon: User, label: 'My Profile', path: '/profile' },
    { icon: Shield, label: 'Addresses', path: '/addresses' },
    { icon: Bell, label: 'Notifications', path: '#' },
    { icon: Settings, label: 'Settings', path: '#' },
    { icon: HelpCircle, label: 'Help Center', path: '#' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <div className="flex items-center justify-between border-b border-gray-100 pb-8">
        <h1 className="text-5xl font-black tracking-tighter uppercase">Profile</h1>
        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Account Settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* User Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 text-center">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-indigo-600 flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-indigo-100">
              {user?.name?.substring(0, 2).toUpperCase()}
            </div>
            <h3 className="text-xl font-bold text-gray-900">{user?.name}</h3>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{user?.email}</p>
          </div>
          
          <button 
            onClick={() => {
              logout();
              navigate('/auth');
            }}
            className="w-full flex items-center justify-center gap-3 p-5 bg-red-50 text-red-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-100 transition-colors"
          >
            <LogOut size={18} /> Log Out
          </button>
        </div>

        {/* Menu Items */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
            {menuItems.map((item, i) => (
              <button
                key={item.label}
                onClick={() => item.path !== '#' && navigate(item.path)}
                className={`w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-colors ${
                  i !== menuItems.length - 1 ? 'border-b border-gray-50' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:text-indigo-600 transition-colors">
                    <item.icon size={20} />
                  </div>
                  <span className="text-sm font-black uppercase tracking-widest text-gray-700">{item.label}</span>
                </div>
                <ChevronRight size={18} className="text-gray-300" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
