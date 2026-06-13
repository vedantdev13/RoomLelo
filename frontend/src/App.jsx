import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PremiumProvider } from './context/PremiumContext';
import PremiumRoute from './components/PremiumRoute';
import { Toaster } from 'react-hot-toast';
import ErrorBoundary from './components/ErrorBoundary';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Rooms from './pages/Rooms';
import Profile from './pages/Profile';
import AIRoomFinder from './pages/AIRoomFinder';
import RoommateMatch from './pages/RoommateMatch';
import AddListing from './pages/AddListing';
import Premium from './pages/Premium';
import RoomDetails from './pages/RoomDetails';
import ExpenseSplit from './pages/ExpenseSplit';
import NearbyEssentials from './pages/NearbyEssentials';
import SavedRooms from './pages/SavedRooms';
import CompareRooms from './pages/CompareRooms';
import VisitRequests from './pages/VisitRequests';
import Messages from './pages/Messages';
import MyListings from './pages/MyListings';
import AIAssistant from './components/AIAssistant';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 relative overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-500/20 blur-[100px] rounded-full"></div>
        
        {/* Logo Shimmer */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-800/80 border border-slate-700/50 shadow-2xl flex items-center justify-center mb-6 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]"></div>
            <div className="w-8 h-8 rounded-full border-2 border-primary-500/50 border-t-primary-500 animate-spin"></div>
          </div>
          
          <div className="w-48 h-5 bg-slate-800/80 rounded-full overflow-hidden relative mb-3">
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]"></div>
          </div>
          <div className="w-32 h-3 bg-slate-800/60 rounded-full overflow-hidden relative">
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <PremiumProvider>
        <ErrorBoundary>
          <Router>
            <Toaster 
              position="bottom-right"
              toastOptions={{
                className: '!bg-slate-800 !text-slate-100 !border !border-slate-700 !shadow-2xl',
                success: { iconTheme: { primary: '#10b981', secondary: '#0f172a' } },
                error: { iconTheme: { primary: '#ef4444', secondary: '#0f172a' } },
              }}
            />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/rooms" element={<Rooms />} />
              <Route path="/rooms/:id" element={<RoomDetails />} />
              <Route path="/about" element={<Navigate to="/#how-it-works" replace />} />
              
              {/* Protected Routes */}
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/my-listings" element={<ProtectedRoute><MyListings /></ProtectedRoute>} />
              <Route path="/add-listing" element={<ProtectedRoute><AddListing /></ProtectedRoute>} />
              <Route path="/premium" element={<ProtectedRoute><Premium /></ProtectedRoute>} />
              <Route path="/expense-split" element={<ProtectedRoute><ExpenseSplit /></ProtectedRoute>} />
              <Route path="/nearby-essentials" element={<ProtectedRoute><NearbyEssentials /></ProtectedRoute>} />
              <Route path="/saved-rooms" element={<ProtectedRoute><SavedRooms /></ProtectedRoute>} />
              <Route path="/compare" element={<ProtectedRoute><CompareRooms /></ProtectedRoute>} />
              <Route path="/visit-requests" element={<ProtectedRoute><VisitRequests /></ProtectedRoute>} />
              <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />

              {/* Premium Protected Routes */}
              <Route path="/ai-room-finder" element={<ProtectedRoute><PremiumRoute><AIRoomFinder /></PremiumRoute></ProtectedRoute>} />
              <Route path="/roommate-match" element={<ProtectedRoute><PremiumRoute><RoommateMatch /></PremiumRoute></ProtectedRoute>} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <AIAssistant />
          </Router>
        </ErrorBoundary>
      </PremiumProvider>
    </AuthProvider>
  );
}

export default App;
