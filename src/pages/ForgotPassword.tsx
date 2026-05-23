import { Lock, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white px-8 py-12 flex flex-col items-center">
      <button 
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 p-2 rounded-xl bg-gray-50 text-gray-800"
      >
        <ArrowLeft size={20} />
      </button>

      <div className="mt-12 mb-10">
        <div className="w-20 h-20 bg-purple-50 rounded-3xl flex items-center justify-center relative">
          <div className="absolute inset-0 bg-purple-100 rounded-3xl rotate-6 -z-10" />
          <Lock size={32} className="text-primary" />
        </div>
      </div>

      <div className="text-center space-y-2 mb-10">
        <h2 className="text-xl font-bold text-red-500">Forget Password</h2>
        <p className="text-xs text-gray-400 max-w-[200px] mx-auto leading-relaxed">
          Enter your email address and we will send you a link to reset your password.
        </p>
      </div>

      <div className="w-full space-y-6">
        <div className="space-y-1">
          <input 
            type="email" 
            placeholder="Enter your email address"
            className="w-full border border-gray-100 bg-gray-50/50 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-300"
          />
        </div>

        <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-purple-100 active:scale-95 transition-transform">
          Send Reset Link
        </button>
      </div>

      <p className="mt-8 text-xs text-gray-400">
        Remember your password? <button onClick={() => navigate('/login')} className="text-primary font-bold">Login</button>
      </p>
    </div>
  );
};

export default ForgotPassword;
