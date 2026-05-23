import { useParams } from 'react-router-dom';
import { ORDERS } from '../data';
import { CheckCircle2, Circle } from 'lucide-react';

const OrderDetails = () => {
  const { id } = useParams();
  const order = ORDERS.find(o => o.id.replace('#', '') === id) || ORDERS[0];

  const steps = ['Order Placed', 'Confirmed', 'Shipped', 'Delivered'];
  const currentStep = steps.indexOf(order.status) + 1;

  return (
    <div className="px-4 py-4 space-y-6">
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 flex justify-between items-center">
        <div>
          <h3 className="text-sm font-bold text-gray-800">Order #{id}</h3>
          <p className="text-[10px] text-gray-400 mt-0.5">{order.date} | {order.items} Items</p>
        </div>
        <span className={`text-[10px] font-bold px-3 py-1.5 rounded-lg ${
          order.status === 'Delivered' ? 'bg-green-50 text-green-500' : 'bg-orange-50 text-orange-500'
        }`}>
          {order.status}
        </span>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-bold text-gray-800">Order Status</h4>
        <div className="relative flex justify-between items-start pt-2">
          {/* Track Line */}
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-100 -z-0" />
          <div className="absolute top-4 left-0 h-0.5 bg-green-500 -z-0 transition-all duration-1000" style={{ width: `${(currentStep - 1) * 33.33}%` }} />
          
          {steps.map((step, i) => (
            <div key={step} className="flex flex-col items-center gap-2 relative z-10 w-1/4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${
                i < currentStep ? 'bg-white border-green-500 text-green-500' : 'bg-white border-gray-100 text-gray-300'
              }`}>
                {i < currentStep ? <CheckCircle2 size={16} className="fill-green-500 text-white" /> : <Circle size={10} />}
              </div>
              <span className={`text-[8px] font-bold text-center ${i < currentStep ? 'text-gray-800' : 'text-gray-400'}`}>
                {step}
              </span>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-gray-400 text-center pt-2">
           {order.status === 'Delivered' ? `Delivered on May 02, 2024` : 'We have received your order and it is being processed.'}
        </p>
      </div>

      <div className="space-y-4">
        {order.products.map((product) => (
          <div key={product.id} className="flex gap-4">
            <div className="w-16 h-16 rounded-xl bg-gray-50 overflow-hidden flex-shrink-0">
               <img src={product.image} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex justify-between">
                <h5 className="text-xs font-bold text-gray-800">{product.name}</h5>
                <span className="text-xs font-bold text-gray-800">${product.price}</span>
              </div>
              <div className="flex justify-between items-end mt-1">
                <p className="text-[10px] text-gray-400">
                  {product.size ? `${product.size} | ` : ''} Color: {product.color || 'Blue'}
                </p>
                <span className="text-[10px] text-gray-400">x1</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4 space-y-3 border-t border-dashed border-gray-200">
        <h4 className="text-sm font-bold text-gray-800">Order Summary</h4>
        <div className="flex justify-between text-[11px]">
          <span className="text-gray-500">Subtotal ({order.items} Item)</span>
          <span className="font-bold text-gray-800">${order.total}</span>
        </div>
        <div className="flex justify-between text-[11px]">
          <span className="text-gray-500">Shipping</span>
          <span className="font-bold text-green-500">FREE</span>
        </div>
        <div className="flex justify-between text-sm pt-2 border-t border-gray-50">
          <span className="font-bold text-gray-800">Total</span>
          <span className="font-bold text-primary">${order.total}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
