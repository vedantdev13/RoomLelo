import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, LogOut, User as UserIcon, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed top-0 left-0 right-0 z-[100] px-4 py-4 pointer-events-none"
    >
      <div className="max-w-6xl mx-auto glass-card rounded-2xl px-6 py-4 flex items-center justify-between shadow-2xl pointer-events-auto">
        
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 p-0.5 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0a0f1d] rounded-[10px] flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
          </div>
          <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
            MereRoomLelo
          </span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Home</Link>
          <Link to="/rooms" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Find Rooms</Link>
          <Link to="/about" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">How it Works</Link>
        </div>

        {/* Auth Actions */}
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <Link to="/my-listings" className="hidden sm:flex items-center text-sm font-medium text-gray-300 hover:text-white transition-colors">
                <Home className="w-4 h-4 mr-2" /> My Listings
              </Link>
              <Link to="/dashboard" className="hidden sm:flex items-center text-sm font-medium text-gray-300 hover:text-white transition-colors">
                <UserIcon className="w-4 h-4 mr-2" /> Dashboard
              </Link>
              <button 
                onClick={handleLogout}
                className="flex items-center px-4 py-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-all text-sm font-medium"
              >
                <LogOut className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Sign In
              </Link>
              <Link to="/signup" className="btn-primary text-sm py-2 px-5 rounded-xl">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
