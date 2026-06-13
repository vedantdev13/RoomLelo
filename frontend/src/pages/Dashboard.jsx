import React from 'react';
import { useAuth } from '../context/AuthContext';
import { usePremium } from '../context/PremiumContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon, Heart, MessageSquare, CheckCircle, Sparkles, Search, Users, Building2, MapPin, ArrowRight, Clock, Star, Bot, ShieldCheck, Zap, Calculator, Store, Bookmark, Calendar, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import dashboardHero from '../assets/dashboard-hero.png';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { premiumState } = usePremium();
  const navigate = useNavigate();

  if (!user) return null;

  const stats = [
    { label: 'Saved Rooms', value: '3', icon: Heart, color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/20' },
    { label: 'Unread Messages', value: '2', icon: MessageSquare, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
    { label: 'Profile Score', value: '85%', icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
    { label: 'AI Matches', value: '12', icon: Sparkles, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
  ];

  const actions = [
    { title: 'Find Rooms', desc: 'Browse available verified listings', icon: Search, color: 'from-cyan-600 to-blue-500', link: '/rooms' },
    { title: 'AI Room Finder', desc: 'Get smart recommendations', icon: Sparkles, color: 'from-purple-600 to-indigo-500', link: '/ai-room-finder' },
    { title: 'Roommate Match', desc: 'Find your ideal flatmate', icon: Users, color: 'from-pink-600 to-rose-500', link: '/roommate-match' },
    { title: 'Saved Rooms', desc: 'View your wishlist', icon: Bookmark, color: 'from-pink-500 to-rose-600', link: '/saved-rooms' },
    { title: 'Visit Requests', desc: 'Track property visits', icon: Calendar, color: 'from-violet-500 to-fuchsia-600', link: '/visit-requests' },
    { title: 'Messages', desc: 'Chat with owners/students', icon: MessageCircle, color: 'from-blue-500 to-indigo-600', link: '/messages' },
    { title: 'List Property', desc: 'Post your room for students', icon: Building2, color: 'from-emerald-600 to-teal-500', link: '/add-listing' },
    { title: 'Expense Split', desc: 'Split rent and bills with roommates', icon: Calculator, color: 'from-amber-500 to-orange-600', link: '/expense-split' },
    { title: 'Nearby Essentials', desc: 'Find mess, grocery, hospital nearby', icon: Store, color: 'from-sky-500 to-blue-600', link: '/nearby-essentials' },
  ];

  const recommendations = [
    { id: 'room-1', title: 'Luxury Co-living Space', location: 'Viman Nagar, Pune', price: '₹12,000/mo', match: '98%', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=400&h=250' },
    { id: 'room-2', title: 'Premium Boys Hostel', location: 'Kharadi, Pune', price: '₹8,500/mo', match: '95%', image: 'https://images.unsplash.com/photo-1502672260266-1c1de2d93688?auto=format&fit=crop&q=80&w=400&h=250' },
  ];

  const activities = [
    { text: 'Owner replied to your message regarding "Luxury Co-living Space".', time: '2 hours ago' },
    { text: 'AI matched you with 3 new properties in Viman Nagar.', time: '5 hours ago' },
    { text: 'You saved "Premium Boys Hostel".', time: '1 day ago' },
    { text: 'Payment successful for Premium Membership.', time: '2 days ago' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12 overflow-x-hidden relative font-sans text-slate-300">
      
      {/* Premium Ambient Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] mix-blend-screen animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] mix-blend-screen animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-[10%] left-[20%] w-[700px] h-[700px] bg-cyan-600/10 rounded-full blur-[150px] mix-blend-screen animate-blob" style={{ animationDelay: '4s' }}></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)]"></div>
      </div>

      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 pointer-events-none">
        
        {/* Welcome Banner */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center space-x-4 mb-8 pointer-events-auto mt-6"
        >
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-500 p-[2px] shadow-[0_0_20px_rgba(99,102,241,0.3)]">
            <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center overflow-hidden">
              <img src={`https://ui-avatars.com/api/?name=${user.name}&background=1e293b&color=fff`} alt={user.name} className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight flex items-center">
              Welcome back, <span className="ml-2 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-400"> {user.name}!</span> <span className="ml-2 text-2xl animate-waving-hand inline-block">👋</span>
            </h1>
            <p className="text-slate-400 capitalize flex items-center text-sm mt-1 font-medium">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-slate-800 text-slate-300 border border-slate-700 mr-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 shadow-[0_0_8px_#34d399]"></span>
                {user.role}
              </span> 
              • {user.city}
            </p>
          </div>
        </motion.div>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-10 mb-14 items-center pointer-events-auto relative z-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="glass-card p-8 lg:p-10 border border-slate-700/40 rounded-3xl relative overflow-hidden bg-slate-800/20 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.4)] pointer-events-auto"
          >
            {/* Subtle glow inside card */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-cyan-500/20 blur-[80px] rounded-full pointer-events-none"></div>
            <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-purple-500/20 blur-[80px] rounded-full pointer-events-none"></div>
            
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/50 shadow-inner mb-6 text-indigo-400">
              <Search className="w-5 h-5" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-[1.1] tracking-tight">
              Find Your Perfect Stay <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">
                Near College
              </span>
            </h2>
            
            <p className="text-slate-400 text-lg mb-8 max-w-md leading-relaxed">
              Manage your saved rooms, check incoming messages, and book your dream stay securely.
            </p>
            
            <div className="flex flex-wrap gap-4 relative z-10 pointer-events-auto">
              <button onClick={() => navigate('/rooms')} className="group relative inline-flex items-center justify-center text-sm font-semibold px-6 py-3 rounded-xl text-white bg-gradient-to-r from-indigo-500 to-purple-600 overflow-hidden shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-transform hover:scale-105 active:scale-95 cursor-pointer">
                <span className="relative z-10 flex items-center">Start Browsing <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" /></span>
              </button>
              <button onClick={() => navigate('/profile')} className="px-6 py-3 rounded-xl border border-slate-700/60 bg-slate-800/40 hover:bg-slate-700/60 hover:border-slate-600 text-slate-200 text-sm font-medium transition-all flex items-center backdrop-blur-md shadow-sm cursor-pointer hover:shadow-lg">
                Complete Profile <ArrowRight className="w-4 h-4 ml-2 opacity-70" />
              </button>
            </div>
          </motion.div>

          {/* 3D Premium Illustration Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="hidden lg:flex justify-center items-center h-full relative pointer-events-auto cursor-pointer group"
          >
            {/* The 3D Render Image */}
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative w-full max-w-[450px] aspect-square rounded-2xl z-10"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img src={dashboardHero} alt="3D Room Setup" className="w-full h-full object-contain relative z-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]" />
            </motion.div>

            {/* Floating Tags */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-0 glass-card px-4 py-2 rounded-xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-xl z-20 flex items-center shadow-xl pointer-events-none"
            >
              <Bot className="w-4 h-4 text-cyan-400 mr-2" />
              <div className="text-left">
                <p className="text-xs font-bold text-white">AI Match</p>
                <p className="text-[10px] text-slate-400">Smart Suggestions</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-20 right-4 glass-card px-4 py-2 rounded-xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-xl z-20 flex items-center shadow-xl pointer-events-none"
            >
              <Heart className="w-4 h-4 text-pink-400 mr-2" />
              <div className="text-left">
                <p className="text-xs font-bold text-white">No Broker</p>
                <p className="text-[10px] text-slate-400">Zero Brokerage</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-16 left-12 glass-card px-4 py-2 rounded-xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-xl z-20 flex items-center shadow-xl pointer-events-none"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400 mr-2" />
              <div className="text-left">
                <p className="text-xs font-bold text-white">Verified</p>
                <p className="text-[10px] text-slate-400">100% Verified</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 pointer-events-auto relative z-20"
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.03 }}
              className="glass-card p-5 lg:p-6 rounded-2xl border border-slate-700/40 group cursor-pointer bg-slate-800/30 backdrop-blur-sm hover:bg-slate-800/60 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] relative overflow-hidden"
            >
              {/* Subtle hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ background: `radial-gradient(circle at 100% 100%, ${stat.color.replace('text-', 'var(--tw-colors-')} 0%, transparent 50%)`, opacity: 0.05 }}></div>
              
              <div className="flex justify-between items-start mb-2 lg:mb-4 relative z-10">
                <div>
                  <p className="text-slate-400 text-xs lg:text-sm font-medium mb-1 group-hover:text-slate-300 transition-colors">{stat.label}</p>
                  <h3 className="text-2xl lg:text-3xl font-extrabold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all">{stat.value}</h3>
                </div>
                <div className={`p-2 lg:p-3 rounded-xl border ${stat.bg} ${stat.color} shadow-inner bg-opacity-30 group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-5 h-5 lg:w-6 lg:h-6" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12 pointer-events-auto relative z-20">
          
          {/* Main Content Area (2/3 width) */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Quick Actions */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white tracking-tight">Quick Actions</h3>
              </div>
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5"
              >
                {actions.map((action, index) => (
                  <motion.div 
                    key={index}
                    onClick={() => navigate(action.link)}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative p-[1px] rounded-2xl bg-gradient-to-br from-slate-700/50 to-slate-800/50 cursor-pointer overflow-hidden group hover:from-slate-600 hover:to-slate-700 transition-colors"
                  >
                    <div className="relative h-full bg-[#0F172A]/90 backdrop-blur-xl p-5 rounded-[15px] flex items-center gap-4 z-10 transition-colors group-hover:bg-[#131C31]/90">
                      <div className={`w-12 h-12 rounded-[14px] bg-gradient-to-br ${action.color} flex items-center justify-center shadow-lg shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <action.icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-bold text-slate-100 mb-0.5 group-hover:text-white transition-colors">{action.title}</h4>
                        <p className="text-xs text-slate-400 leading-snug">{action.desc}</p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                        <ArrowRight className="w-4 h-4 text-slate-300" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Recommendations */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white tracking-tight">AI Recommendations</h3>
                <span className="text-xs font-semibold text-indigo-400 cursor-pointer hover:text-indigo-300 transition-colors">View all recommendations</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {recommendations.map((room, i) => (
                  <motion.div 
                    key={i}
                    onClick={() => navigate(`/rooms/${room.id}`)}
                    whileHover={{ y: -6 }}
                    className="glass-card rounded-2xl overflow-hidden group border border-slate-700/40 bg-slate-800/20 backdrop-blur-md cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300"
                  >
                    <div className="h-44 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80 z-10"></div>
                      <img src={room.image} alt={room.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      
                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-xs font-bold shadow-lg flex items-center">
                        <Sparkles className="w-3 h-3 mr-1.5" /> {room.match} Match
                      </div>
                      <button className="absolute top-3 right-3 z-20 p-2 rounded-full bg-slate-900/50 backdrop-blur-md text-slate-300 hover:text-pink-500 hover:bg-slate-800 transition-all border border-slate-700/50">
                        <Heart className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="p-5">
                      <h4 className="text-lg font-bold text-white truncate mb-1">{room.title}</h4>
                      <p className="text-xs text-slate-400 mb-4 flex items-center font-medium"><MapPin className="w-3.5 h-3.5 mr-1.5 text-slate-500" />{room.location}</p>
                      
                      <div className="flex justify-between items-center pt-4 border-t border-slate-700/50">
                        <span className="text-cyan-400 font-bold text-lg">{room.price}</span>
                        <div className="text-xs text-slate-300 font-semibold group-hover:text-cyan-400 flex items-center transition-colors pointer-events-none">
                          View Details <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar (1/3 width) */}
          <div className="space-y-8">
            
            {/* Upgrade/Premium CTA */}
            <motion.div 
              whileHover={{ y: -5 }}
              onClick={() => navigate('/premium')}
              className={`glass-card rounded-3xl p-[2px] relative overflow-hidden group cursor-pointer shadow-xl ${
                premiumState.isPremium 
                  ? 'bg-gradient-to-br from-emerald-500 via-teal-500 to-slate-900' 
                  : 'bg-gradient-to-br from-purple-500 via-pink-500 to-slate-900'
              }`}
            >
              <div className="relative h-full bg-slate-900/95 backdrop-blur-2xl p-6 lg:p-8 rounded-[22px] overflow-hidden">
                {/* Decorative background glow */}
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-[50px] opacity-40 pointer-events-none ${premiumState.isPremium ? 'bg-emerald-500' : 'bg-pink-500'}`}></div>
                
                {premiumState.isPremium ? (
                  <>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-5 shadow-lg shadow-emerald-500/20">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Premium Active</h4>
                    <p className="text-sm font-semibold text-emerald-400 mb-3">{premiumState.plan}</p>
                    <p className="text-xs text-slate-400 mb-6 font-medium">Valid until: {new Date(premiumState.endDate).toLocaleDateString()}</p>
                    <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-semibold transition-colors pointer-events-none text-sm border border-slate-700">
                      Manage Plan
                    </button>
                  </>
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-5 shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform duration-300">
                      <Star className="w-6 h-6 text-white" fill="currentColor" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">Get Premium</h4>
                    <p className="text-sm text-slate-400 mb-6 leading-relaxed">Unlock advanced AI filters, priority support, and verified owner contact details directly.</p>
                    <button className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-[0_0_20px_rgba(217,70,239,0.3)] transition-transform group-hover:scale-[1.02] active:scale-95 pointer-events-none text-sm flex items-center justify-center">
                      Upgrade Now <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <div className="glass-card p-6 lg:p-7 rounded-3xl border border-slate-700/40 bg-slate-800/20 backdrop-blur-md shadow-lg">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold text-white tracking-tight">Recent Activity</h3>
                <span className="text-xs font-semibold text-cyan-400 cursor-pointer hover:text-cyan-300 transition-colors">View All</span>
              </div>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
                {activities.map((act, i) => (
                  <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full border border-slate-700 bg-slate-800 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(0,0,0,0.2)] group-hover:bg-slate-700 transition-colors z-10 absolute left-0 md:left-1/2 transform -translate-x-0 md:-translate-x-1/2">
                       {i === 0 ? <MessageSquare className="w-3 h-3 text-amber-400" /> : 
                        i === 1 ? <Sparkles className="w-3 h-3 text-purple-400" /> :
                        i === 2 ? <Heart className="w-3 h-3 text-pink-400" /> :
                        <CheckCircle className="w-3 h-3 text-emerald-400" />}
                    </div>
                    <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] pl-12 md:pl-0">
                      <div className="p-4 bg-slate-800/40 rounded-xl border border-slate-700/50 hover:bg-slate-800/60 transition-colors shadow-sm">
                        <p className="text-xs text-slate-300 leading-relaxed mb-2">{act.text}</p>
                        <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">{act.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
