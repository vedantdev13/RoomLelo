import React from 'react';
import { Navigate } from 'react-router-dom';
import { usePremium } from '../context/PremiumContext';

const PremiumRoute = ({ children }) => {
  const { premiumState, loading } = usePremium();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-500"></div>
      </div>
    );
  }

  if (!premiumState.isPremium) {
    // Redirect to premium pricing if not premium
    return <Navigate to="/premium" replace />;
  }

  return children;
};

export default PremiumRoute;
