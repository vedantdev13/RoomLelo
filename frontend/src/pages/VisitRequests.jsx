import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Calendar, Clock, MapPin, MessageSquare, Check, X, CalendarClock, User, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const VisitRequests = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [rescheduleForm, setRescheduleForm] = useState({ date: '', time: '' });

  // Mocking role - user.role might not be set properly, assuming default is student unless explicitly owner
  const isOwner = user?.role === 'owner';

  useEffect(() => {
    const allRequests = JSON.parse(localStorage.getItem('visitRequests') || '[]');
    // Filter based on role
    if (isOwner) {
      setRequests(allRequests.filter(req => req.ownerId === user.id || req.ownerId === 'owner-123')); // mock fallback
    } else {
      setRequests(allRequests.filter(req => req.studentId === user.id || req.studentId === 'student-123')); // mock fallback
    }
  }, [user, isOwner]);

  const updateRequestStatus = (id, newStatus, extraNote = '') => {
    const allRequests = JSON.parse(localStorage.getItem('visitRequests') || '[]');
    const reqIndex = allRequests.findIndex(r => r.id === id);
    
    if (reqIndex >= 0) {
      const request = allRequests[reqIndex];
      request.status = newStatus;
      
      // Save updated requests
      localStorage.setItem('visitRequests', JSON.stringify(allRequests));
      
      // Update local state
      setRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));

      // Generate System Chat Message
      const chats = JSON.parse(localStorage.getItem('chats') || '[]');
      const chatIndex = chats.findIndex(c => c.listingId === request.listingId && c.studentId === request.studentId);
      
      let msgText = '';
      if (newStatus === 'Accepted') msgText = `Owner accepted your visit request for ${request.date} at ${request.time}.`;
      else if (newStatus === 'Rejected') msgText = `Owner rejected your visit request.`;
      else if (newStatus === 'Rescheduled') msgText = `Owner suggested a new visit time: ${extraNote}.`;
      else if (newStatus === 'Cancelled') msgText = `Student cancelled the visit request.`;

      const sysMsg = {
        id: `msg-${Date.now()}`,
        sender: 'system',
        text: msgText,
        timestamp: new Date().toISOString()
      };

      if (chatIndex >= 0) {
        chats[chatIndex].messages.push(sysMsg);
        chats[chatIndex].unreadCount = (chats[chatIndex].unreadCount || 0) + 1;
        chats[chatIndex].lastMessage = sysMsg.text;
        chats[chatIndex].updatedAt = new Date().toISOString();
        localStorage.setItem('chats', JSON.stringify(chats));
      }
    }
  };

  const handleRescheduleSubmit = (e) => {
    e.preventDefault();
    if (selectedRequest) {
      const newTimeStr = `${rescheduleForm.date} at ${rescheduleForm.time}`;
      updateRequestStatus(selectedRequest.id, 'Rescheduled', newTimeStr);
      setIsRescheduleModalOpen(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Accepted': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Rejected': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'Rescheduled': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      case 'Cancelled': return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12 font-sans text-slate-300 relative overflow-x-hidden">
      {/* Ambient Premium Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)]"></div>
      </div>

      <Navbar />

      <div className="max-w-5xl mx-auto px-4 lg:px-8 relative z-10">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Visit Requests</h1>
            </div>
            <p className="text-slate-400">
              {isOwner ? "Manage incoming property visit requests" : "Track your scheduled property visits"}
            </p>
          </div>
          
          <div className="hidden sm:flex items-center bg-slate-800/50 p-1 rounded-xl border border-slate-700">
            <span className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${!isOwner ? 'bg-slate-700 text-white' : 'text-slate-400'}`}>Student</span>
            <span className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${isOwner ? 'bg-slate-700 text-white' : 'text-slate-400'}`}>Owner View Mock</span>
          </div>
        </div>

        {requests.length > 0 ? (
          <div className="space-y-4">
            {requests.map(request => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={request.id} 
                className="glass-card bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-5 md:p-6 shadow-xl flex flex-col md:flex-row gap-6 md:items-center justify-between hover:border-slate-600 transition-colors"
              >
                
                <div className="flex-1">
                  <div className="flex items-center justify-between md:justify-start gap-3 mb-3">
                    <h3 className="text-xl font-bold text-white leading-tight">{request.listingTitle}</h3>
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:flex md:flex-wrap gap-x-6 gap-y-2 mb-4">
                    <p className="text-sm text-slate-300 flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-violet-400" /> {request.date}
                    </p>
                    <p className="text-sm text-slate-300 flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-violet-400" /> {request.time}
                    </p>
                    <p className="text-sm text-slate-300 flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-cyan-400" /> {request.purpose}
                    </p>
                    {isOwner && (
                      <p className="text-sm text-slate-300 flex items-center col-span-2 md:col-span-1">
                        <User className="w-4 h-4 mr-2 text-amber-400" /> {request.studentName}
                      </p>
                    )}
                  </div>
                  
                  {request.note && (
                    <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-700/50">
                      <p className="text-xs text-slate-500 font-semibold mb-1">Note:</p>
                      <p className="text-sm text-slate-300 italic">"{request.note}"</p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap md:flex-col justify-end gap-2 shrink-0 md:w-48">
                  <button 
                    onClick={() => navigate(`/messages?listingId=${request.listingId}`)}
                    className="w-full sm:w-auto md:w-full bg-slate-700 hover:bg-slate-600 text-white text-sm font-bold py-2.5 px-4 rounded-xl transition-colors border border-slate-600 flex items-center justify-center"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" /> Open Chat
                  </button>

                  {isOwner && request.status === 'Pending' && (
                    <>
                      <button 
                        onClick={() => updateRequestStatus(request.id, 'Accepted')}
                        className="w-full sm:w-auto md:w-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 text-sm font-bold py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center"
                      >
                        <Check className="w-4 h-4 mr-2" /> Accept
                      </button>
                      <button 
                        onClick={() => { setSelectedRequest(request); setIsRescheduleModalOpen(true); }}
                        className="w-full sm:w-auto md:w-full bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/30 text-sm font-bold py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center"
                      >
                        <CalendarClock className="w-4 h-4 mr-2" /> Reschedule
                      </button>
                      <button 
                        onClick={() => updateRequestStatus(request.id, 'Rejected')}
                        className="w-full sm:w-auto md:w-full bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30 text-sm font-bold py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center"
                      >
                        <X className="w-4 h-4 mr-2" /> Reject
                      </button>
                    </>
                  )}

                  {!isOwner && request.status === 'Pending' && (
                    <button 
                      onClick={() => updateRequestStatus(request.id, 'Cancelled')}
                      className="w-full sm:w-auto md:w-full bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30 text-sm font-bold py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center"
                    >
                      <X className="w-4 h-4 mr-2" /> Cancel Request
                    </button>
                  )}
                </div>

              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 glass-card bg-slate-800/20 border border-slate-700/30 rounded-3xl">
            <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-6 border border-slate-700">
              <Calendar className="w-8 h-8 text-slate-500" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">No Visit Requests</h2>
            <p className="text-slate-400 text-center max-w-sm mb-6">
              {isOwner ? "You don't have any pending visit requests for your properties." : "You haven't scheduled any property visits yet."}
            </p>
            {!isOwner && (
              <button 
                onClick={() => navigate('/rooms')}
                className="bg-gradient-to-r from-violet-500 to-fuchsia-600 text-white font-bold px-8 py-3 rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:scale-105 transition-transform"
              >
                Find Rooms
              </button>
            )}
          </div>
        )}
      </div>

      {/* Reschedule Modal */}
      <AnimatePresence>
        {isRescheduleModalOpen && (
          <div className="fixed inset-0 z-[600] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => setIsRescheduleModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden p-6"
            >
              <h3 className="text-xl font-bold text-white mb-4">Reschedule Visit</h3>
              
              <form onSubmit={handleRescheduleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">New Date</label>
                  <input 
                    type="date" 
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={rescheduleForm.date}
                    onChange={(e) => setRescheduleForm({...rescheduleForm, date: e.target.value})}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">New Time</label>
                  <input 
                    type="time" 
                    required
                    value={rescheduleForm.time}
                    onChange={(e) => setRescheduleForm({...rescheduleForm, time: e.target.value})}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setIsRescheduleModalOpen(false)}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition-colors border border-slate-700"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                  >
                    Reschedule
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default VisitRequests;
