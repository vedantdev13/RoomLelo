import React from 'react';
import Navbar from '../components/Navbar';

const Profile = () => {
  return (
    <div className="min-h-screen bg-slate-900 pt-32 px-4 relative overflow-x-hidden">
      <div className="mesh-bg"></div>
      <Navbar />
      <div className="max-w-6xl mx-auto glass-card p-12 text-center relative z-10 pointer-events-auto">
        <h1 className="text-4xl font-bold text-slate-100 mb-4">Complete Profile</h1>
        <p className="text-slate-400">Update your details. Coming soon.</p>
      </div>
    </div>
  );
};

export default Profile;
