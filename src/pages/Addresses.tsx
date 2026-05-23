import { motion } from 'framer-motion';
import { Plus, ChevronRight, Edit2, Trash2 } from 'lucide-react';

const Addresses = () => {
  const addresses = [
    {
      id: 1,
      label: 'Home',
      name: 'John Doe',
      street: '123, Green Street, New York,',
      city: 'NY 10001, USA',
      phone: '+1 987 655 3210',
      isDefault: true,
      gradient: 'from-orange-300 via-pink-400 to-purple-500'
    },
    {
      id: 2,
      label: 'Office',
      name: 'John Doe',
      street: '456, Park Avenue, New York,',
      city: 'NY 10022, USA',
      phone: '+1 987 654 3210',
      isDefault: false
    }
  ];

  return (
    <div className="px-4 py-4 space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-gray-800">My Addresses</h3>
        <button className="flex items-center gap-1 text-primary text-xs font-bold">
          <Plus size={14} /> Add New
        </button>
      </div>

      <div className="space-y-4">
        {addresses.map((addr) => (
          <motion.div
            key={addr.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl overflow-hidden shadow-sm ${
              addr.gradient 
                ? `bg-gradient-to-br ${addr.gradient} text-white` 
                : 'bg-white border border-gray-100 text-gray-800'
            }`}
          >
            <div className="p-5 space-y-3">
              <div className="flex justify-between items-start">
                <span className={`text-sm font-bold ${addr.gradient ? 'text-white/90' : 'text-gray-800'}`}>
                  {addr.label}
                </span>
                {addr.isDefault && (
                  <span className="bg-white/20 backdrop-blur-md text-white text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-wider">
                    Default
                  </span>
                )}
                {!addr.gradient && <ChevronRight size={16} className="text-gray-400" />}
              </div>
              
              <div className={`space-y-0.5 ${addr.gradient ? 'text-white' : 'text-gray-500'}`}>
                <p className="text-sm font-bold">{addr.name}</p>
                <p className="text-xs opacity-90">{addr.street}</p>
                <p className="text-xs opacity-90">{addr.city}</p>
                <p className="text-xs opacity-90 pt-1">{addr.phone}</p>
              </div>

              <div className={`flex border-t pt-3 mt-4 ${addr.gradient ? 'border-white/20' : 'border-gray-50'}`}>
                <button className={`flex-1 text-xs font-bold flex items-center justify-center gap-2 ${addr.gradient ? 'text-white' : 'text-primary'}`}>
                  <Edit2 size={14} /> Edit
                </button>
                <div className={`w-px h-4 ${addr.gradient ? 'bg-white/20' : 'bg-gray-100'}`} />
                <button className={`flex-1 text-xs font-bold flex items-center justify-center gap-2 ${addr.gradient ? 'text-white' : 'text-red-400'}`}>
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Addresses;
