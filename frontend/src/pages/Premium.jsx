import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { usePremium } from '../context/PremiumContext';
import { useNavigate } from 'react-router-dom';
import { Check, Star, AlertCircle, ShieldCheck } from 'lucide-react';
import { toast } from 'react-hot-toast';

const plans = [
  {
    id: 'day',
    name: 'Day Pass',
    price: 50,
    validity: 1,
    description: 'Perfect for quick searches',
    features: ['24 hours full access', 'AI Room Finder', 'Basic Roommate Match']
  },
  {
    id: 'monthly',
    name: 'Monthly Plan',
    price: 899,
    validity: 30,
    description: 'Most popular for active seekers',
    features: ['30 days full access', 'Priority AI Room Finder', 'Advanced Roommate Match', 'Direct Owner Contact']
  },
  {
    id: 'yearly',
    name: 'Yearly Plan',
    price: 2959,
    validity: 365,
    description: 'Best for long-term planning',
    features: ['365 days full access', 'All Premium Features', 'Zero Brokerage Guarantee', 'Premium Support'],
    bestValue: true
  }
];

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Premium = () => {
  const { activatePremium } = usePremium();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleBuyPlan = async (plan) => {
    setLoading(true);
    const res = await loadRazorpayScript();

    if (!res) {
      toast.error('Razorpay SDK failed to load. Are you online?');
      setLoading(false);
      return;
    }

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_dummy_key_if_missing', // Use test key from env
      amount: plan.price * 100, // Amount in paise
      currency: "INR",
      name: "Mere Room Lelo",
      description: "Demo/Test payment mode for project showcase.",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=100&h=100&fit=crop", // Dummy logo
      handler: function (response) {
        // ONLY on success callback
        activatePremium(plan.name, plan.validity, response.razorpay_payment_id);
        toast.success(`Premium activated! Payment ID: ${response.razorpay_payment_id}`);
        navigate('/dashboard');
      },
      prefill: {
        name: "Test User",
        email: "test@example.com",
        contact: "9999999999"
      },
      theme: {
        color: "#8b5cf6" // accent-500
      }
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.on('payment.failed', function (response) {
      toast.error('Payment failed. Premium was not activated.');
    });
    
    paymentObject.open();
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12 px-4 relative overflow-x-hidden">
      <div className="mesh-bg"></div>
      <Navbar />

      <div className="max-w-6xl mx-auto relative z-10 pointer-events-auto">
        
        {/* Test Mode Warning */}
        <div className="max-w-2xl mx-auto mb-8 bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-amber-400 mb-1">Demo/Test payment mode for project showcase</h4>
            <p className="text-xs text-amber-500/80">
              No real money is charged. Use Razorpay Test UPI or Test Cards in the popup to simulate a successful transaction.
            </p>
          </div>
        </div>

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400 mb-4">
            Unlock Your Perfect Stay
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Get exclusive access to our AI-powered Room Finder and Smart Roommate Match algorithms.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className={`relative glass-card p-8 rounded-3xl border transition-all hover:-translate-y-2 ${
                plan.bestValue 
                  ? 'border-accent-500/50 shadow-[0_0_30px_rgba(139,92,246,0.15)] bg-slate-800/80' 
                  : 'border-slate-700/50 bg-slate-800/50'
              }`}
            >
              {plan.bestValue && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-accent-500 to-primary-500 rounded-full text-xs font-bold text-white uppercase tracking-wider flex items-center">
                  <Star className="w-3 h-3 mr-1 fill-white" /> Best Value
                </div>
              )}
              
              <h3 className="text-xl font-bold text-slate-100 mb-2">{plan.name}</h3>
              <p className="text-slate-400 text-sm mb-6">{plan.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-white">₹{plan.price}</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-slate-300">
                    <Check className="w-5 h-5 mr-3 text-emerald-400 shrink-0" /> {feature}
                  </li>
                ))}
              </ul>
              
              <button 
                disabled={loading}
                onClick={() => handleBuyPlan(plan)}
                className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center ${
                  plan.bestValue 
                    ? 'bg-accent-500 hover:bg-accent-600 text-white shadow-lg shadow-accent-500/25' 
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                <ShieldCheck className="w-4 h-4 mr-2" /> Buy {plan.name}
              </button>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
};

export default Premium;
