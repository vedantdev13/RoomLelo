import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, MapPin, Building, Loader2, ArrowRight, Home } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import HouseIllustration from '../components/HouseIllustration';
import { toast } from 'react-hot-toast';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'student',
    college: '',
    city: ''
  });
  
  const [validationError, setValidationError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  
  const { register, user, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user, navigate]);

  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
    if (error) clearError();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.password || !formData.city) {
      setValidationError('Please fill in all required fields');
      return;
    }
    if (formData.role === 'student' && !formData.college) {
      setValidationError('College is required for students');
      return;
    }
    if (formData.password.length < 8) {
      setValidationError('Password must be at least 8 characters');
      return;
    }

    const result = await register(formData);
    
    if (result.success) {
      toast.success('Account created successfully! Redirecting...');
      setSuccessMsg('Account created successfully! Redirecting...');
      setTimeout(() => navigate('/dashboard'), 1500);
    } else {
      toast.error(result.error || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-x-hidden bg-slate-900 py-12">
      {/* Background Layer */}
      <div className="mesh-bg"></div>

      <div className="w-full max-w-6xl flex flex-col md:flex-row-reverse items-center gap-8 lg:gap-16 relative z-10 pointer-events-none">
        
        {/* Right Side: Illustration */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden md:flex flex-1 flex-col items-center justify-center pointer-events-none"
        >
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-sm">Join Mere Room Lelo</h2>
            <p className="text-slate-400">Discover premium accommodations tailored for your college life.</p>
          </div>
          <HouseIllustration />
        </motion.div>

        {/* Left Side: Form */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-xl flex-1 relative z-50 pointer-events-auto"
        >
          <div className="text-center mb-8 md:hidden">
            <Link to="/" className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 mb-6 shadow-xl backdrop-blur-sm group hover:scale-105 transition-transform">
              <Home className="w-6 h-6 text-accent-500 group-hover:text-accent-400" />
            </Link>
            <h1 className="text-3xl font-bold text-white mb-2">Join Mere Room Lelo</h1>
            <p className="text-gray-400 text-sm">Find your perfect student housing</p>
          </div>

          <div className="glass-card p-8 border-t-[3px] border-t-accent-500 shadow-[0_15px_50px_rgba(0,0,0,0.5)]">
            <Link to="/" className="hidden md:inline-flex mb-6 text-sm text-gray-400 hover:text-white items-center transition-colors">
              <ArrowRight className="w-4 h-4 mr-2 rotate-180" /> Back to Home
            </Link>

            {successMsg && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium flex items-center">
                {successMsg}
              </motion.div>
            )}

            {(error || validationError) && !successMsg && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium">
                {error || validationError}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Role Selection */}
              <div className="flex space-x-4 mb-6">
                {['student', 'owner'].map((r) => (
                  <motion.label 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    key={r} 
                    className={`flex-1 cursor-pointer text-center px-4 py-3 rounded-xl border transition-all ${
                      formData.role === r 
                      ? 'bg-gradient-to-r from-accent-600/30 to-accent-500/20 border-accent-500/50 text-white shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
                      : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={r}
                      checked={formData.role === r}
                      onChange={handleChange}
                      className="hidden"
                    />
                    <span className="capitalize font-semibold">{r}</span>
                  </motion.label>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-300 ml-1">Full Name</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-500 group-focus-within:text-accent-500 transition-colors" />
                    </div>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} className="glass-input w-full pl-11" placeholder="John Doe" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-300 ml-1">Email Address</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-500 group-focus-within:text-accent-500 transition-colors" />
                    </div>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="glass-input w-full pl-11" placeholder="you@example.com" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-300 ml-1">Phone Number</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-500 group-focus-within:text-accent-500 transition-colors" />
                    </div>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="glass-input w-full pl-11" placeholder="1234567890" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-300 ml-1">City</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <MapPin className="h-5 w-5 text-gray-500 group-focus-within:text-accent-500 transition-colors" />
                    </div>
                    <input type="text" name="city" value={formData.city} onChange={handleChange} className="glass-input w-full pl-11" placeholder="Pune" />
                  </div>
                </div>

                {formData.role === 'student' && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-1 md:col-span-2">
                    <label className="text-sm font-medium text-gray-300 ml-1">College Name</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Building className="h-5 w-5 text-gray-500 group-focus-within:text-accent-500 transition-colors" />
                      </div>
                      <input type="text" name="college" value={formData.college} onChange={handleChange} className="glass-input w-full pl-11" placeholder="Raisoni College" />
                    </div>
                  </motion.div>
                )}

                <div className="space-y-1 md:col-span-2">
                  <label className="text-sm font-medium text-gray-300 ml-1">Password</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-500 group-focus-within:text-accent-500 transition-colors" />
                    </div>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} className="glass-input w-full pl-11" placeholder="Min. 8 characters" />
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading || successMsg}
                className="btn-accent w-full flex items-center justify-center mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <Loader2 className="animate-spin w-5 h-5" />
                ) : (
                  <>
                    Create Account <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </motion.button>
            </form>

            <div className="mt-8 text-center text-sm text-gray-400 border-t border-white/5 pt-6">
              Already have an account?{' '}
              <Link to="/login" className="text-accent-500 font-medium hover:text-accent-400 hover:underline transition-all">
                Sign In
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;
