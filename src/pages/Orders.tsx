import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { ORDERS } from '../data';
import { useNavigate } from 'react-router-dom';

const Orders = () => {
  const [activeTab, setActiveTab] = useState('All');
  const navigate = useNavigate();
  
  const tabs = ['All', 'Pending', 'Shipped', 'Delivered', 'Cancelled'];

  const filteredOrders = activeTab === 'All' 
    ? ORDERS 
    : ORDERS.filter(o => o.status === activeTab);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'text-orange-500 bg-orange-50';
      case 'Shipped': return 'text-blue-500 bg-blue-50';
      case 'Delivered': return 'text-green-500 bg-green-50';
      case 'Cancelled': return 'text-red-500 bg-red-50';
      default: return 'text-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="pb-6">
      {/* Tabs */}
      <div className="bg-white sticky top-0 z-10 px-4 py-2 border-b border-gray-50 overflow-x-auto no-scrollbar flex gap-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-xs font-bold whitespace-nowrap pb-2 transition-all relative ${
              activeTab === tab ? 'text-primary' : 'text-gray-400'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <motion.div 
                layoutId="active-tab" 
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" 
              />
            )}
          </button>
        ))}
      </div>

      <div className="px-4 py-4 space-y-4">
        {filteredOrders.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => navigate(`/order/${order.id.replace('#', '')}`)}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 flex gap-4 cursor-pointer active:scale-98 transition-transform"
          >
            <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
               <img src={order.products[0].image} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-between py-0.5">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-bold text-gray-800">Order {order.id}</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">{order.date}</p>
                  <p className="text-[10px] text-gray-400">{order.items} Items</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-sm font-bold text-gray-900">${order.total}</span>
                <ChevronRight size={16} className="text-gray-300" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
