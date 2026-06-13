import React, { createContext, useContext, useState, useEffect } from 'react';

const PremiumContext = createContext();

export const usePremium = () => useContext(PremiumContext);

export const PremiumProvider = ({ children }) => {
  const [premiumState, setPremiumState] = useState({
    isPremium: false,
    plan: null,
    startDate: null,
    endDate: null
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedState = localStorage.getItem('premiumState');
    if (storedState) {
      const parsedState = JSON.parse(storedState);
      // Check if expired
      if (parsedState.endDate && new Date() > new Date(parsedState.endDate)) {
        clearPremium();
      } else {
        setPremiumState(parsedState);
      }
    }
    setLoading(false);
  }, []);

  const activatePremium = (planName, validityDays, paymentId) => {
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + validityDays);

    const newState = {
      isPremium: true,
      plan: planName,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      razorpayPaymentId: paymentId
    };
    
    setPremiumState(newState);
    localStorage.setItem('premiumState', JSON.stringify(newState));
  };

  const clearPremium = () => {
    const defaultState = { isPremium: false, plan: null, startDate: null, endDate: null, razorpayPaymentId: null };
    setPremiumState(defaultState);
    localStorage.removeItem('premiumState');
  };

  return (
    <PremiumContext.Provider value={{ premiumState, activatePremium, clearPremium, loading }}>
      {children}
    </PremiumContext.Provider>
  );
};
