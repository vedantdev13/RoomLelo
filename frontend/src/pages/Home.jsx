import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles, MapPin, Zap, CheckCircle2, Search, Key, Bot, Shield, Headset } from 'lucide-react';
import Navbar from '../components/Navbar';
import heroVilla from '../assets/hero-villa.png';

const Home = () => {
  return (
    <div className="min-h-screen relative overflow-x-hidden bg-slate-900">
      <Navbar />

      {/* Premium Hero Section */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden min-h-screen flex items-center bg-[#050B14]">
        {/* Premium Mesh Gradient Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[10%] w-[800px] h-[800px] bg-primary-500/10 rounded-full blur-[150px] mix-blend-screen animate-blob"></div>
          <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[150px] mix-blend-screen animate-blob" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-[40%] left-[40%] w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[150px] mix-blend-screen animate-blob" style={{ animationDelay: '4s' }}></div>
          {/* Subtle Star Particles */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNykiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050B14]/50 to-[#050B14]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 w-full h-full flex flex-col justify-center">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center mt-12 lg:mt-0">
            
            {/* Hero Text - Left Side */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center lg:text-left pt-10 lg:pt-0"
            >
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center px-4 py-2 rounded-full bg-slate-800/40 border border-slate-700/50 text-primary-400 text-sm font-semibold mb-6 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.15)]"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Next-Gen Student Housing Platform
              </motion.div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-[1.1]">
                Find Your Perfect <br className="hidden lg:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-indigo-400 to-purple-400">
                  Student Stay.
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                Mere Room Lelo uses AI to match you with verified, no-broker accommodations near your college. Safe, affordable, and seamless.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
                <Link to="/signup" className="group relative inline-flex items-center justify-center text-lg font-semibold px-8 py-4 rounded-xl text-white bg-gradient-to-r from-primary-600 to-primary-500 overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.3)] transition-transform hover:scale-105 active:scale-95 w-full sm:w-auto">
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                  <span className="relative z-10 flex items-center">Explore Rooms <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" /></span>
                </Link>
                <a href="#how-it-works" className="px-8 py-4 rounded-xl border border-slate-700/80 bg-slate-800/30 hover:bg-slate-700/60 hover:border-slate-600 text-slate-200 font-medium transition-all w-full sm:w-auto flex items-center justify-center backdrop-blur-md">
                  <span className="w-6 h-6 rounded-full border border-slate-400 flex items-center justify-center mr-2 text-[10px] pl-0.5">▶</span> How it Works
                </a>
              </div>
              
              <div className="mt-12 flex items-center justify-center lg:justify-start space-x-8 text-sm text-slate-400 font-medium">
                <div className="flex items-center"><ShieldCheck className="w-5 h-5 mr-2 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" /> 100% Verified</div>
                <div className="flex items-center"><Zap className="w-5 h-5 mr-2 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" /> Zero Brokerage</div>
              </div>
            </motion.div>

            {/* Hero Visual - Premium 3D Render - Right Side */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="relative hidden lg:flex items-center justify-center h-[700px] w-full"
            >
              {/* Main Image Container */}
              <div className="relative w-full h-[90%] rounded-2xl overflow-hidden shadow-[0_20px_70px_rgba(0,0,0,0.5)] border border-slate-700/30">
                <img 
                  src={heroVilla} 
                  alt="Premium Student Accommodation" 
                  className="w-full h-full object-cover object-center scale-[1.02] hover:scale-105 transition-transform duration-1000 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent opacity-80"></div>
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#050B14]/40"></div>
              </div>

              {/* Floating Feature Cards */}
              
              {/* Card 1: Verified Homes */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-12 top-24 glass-card p-4 pr-6 rounded-2xl border border-slate-700/50 shadow-[0_10px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl z-20 flex items-center gap-4 bg-slate-900/60"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 flex items-center justify-center border border-emerald-500/30">
                  <Shield className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-slate-100 font-bold text-sm">Verified Homes</h4>
                  <p className="text-slate-400 text-xs">Quality Assured</p>
                </div>
              </motion.div>

              {/* Card 2: AI Match */}
              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-8 top-1/2 -translate-y-1/2 glass-card p-4 pr-6 rounded-2xl border border-slate-700/50 shadow-[0_10px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl z-20 flex items-center gap-4 bg-slate-900/60"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500/20 to-indigo-600/20 flex items-center justify-center border border-primary-500/30">
                  <Bot className="w-6 h-6 text-primary-400" />
                </div>
                <div>
                  <h4 className="text-slate-100 font-bold text-sm">AI Match</h4>
                  <p className="text-slate-400 text-xs">Smart Suggestions</p>
                </div>
              </motion.div>

              {/* Card 3: 24/7 Support */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute left-10 bottom-16 glass-card p-4 pr-6 rounded-2xl border border-slate-700/50 shadow-[0_10px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl z-20 flex items-center gap-4 bg-slate-900/60"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-600/20 flex items-center justify-center border border-amber-500/30">
                  <Headset className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h4 className="text-slate-100 font-bold text-sm">24/7 Support</h4>
                  <p className="text-slate-400 text-xs">We're Here</p>
                </div>
              </motion.div>

            </motion.div>
            
          </div>
        </div>

        {/* Credibility Strip */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-slate-800/50 bg-slate-900/40 backdrop-blur-md py-4 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-slate-400 text-sm font-medium">
            <span className="flex items-center"><ShieldCheck className="w-4 h-4 mr-2" /> 100% Verified Listings</span>
            <span className="flex items-center"><Zap className="w-4 h-4 mr-2" /> Zero Brokerage</span>
            <span className="flex items-center"><Bot className="w-4 h-4 mr-2" /> AI Powered Matching</span>
            <span className="flex items-center"><Sparkles className="w-4 h-4 mr-2" /> Student Focused Platform</span>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 relative z-10 bg-slate-950/50 backdrop-blur-sm border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-100 mb-4 tracking-tight">Why Choose Us?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Experience a smarter, safer way to find your college accommodation.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Sparkles, title: "AI Matchmaking", desc: "Our algorithm finds roommates and rooms that perfectly fit your lifestyle and budget." },
              { icon: ShieldCheck, title: "Verified Listings", desc: "Every property and owner is manually verified. Say goodbye to scams and fake photos." },
              { icon: MapPin, title: "Near College", desc: "Filter accommodations based on exact distance from your specific college campus." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.2 }}
                className="glass-card p-8 group hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_10px_40px_rgba(6,182,212,0.1)] border-slate-800"
              >
                <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-6 group-hover:bg-primary-500/20 group-hover:border-primary-500/30 transition-colors shadow-inner">
                  <feature.icon className="w-7 h-7 text-primary-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-100 mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-100 mb-4 tracking-tight">How It Works</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Your journey to the perfect room in three simple steps.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-transparent via-slate-700 to-transparent z-0"></div>

            {[
              { icon: Search, step: "01", title: "Search & Filter", desc: "Browse through hundreds of verified rooms near your college." },
              { icon: Sparkles, step: "02", title: "AI Match", desc: "Get personalized recommendations based on your preferences." },
              { icon: Key, step: "03", title: "Connect & Book", desc: "Chat directly with owners and secure your stay safely." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 rounded-full glass-card border-slate-700 flex items-center justify-center mb-6 shadow-xl relative group">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary-500/20 to-accent-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <item.icon className="w-10 h-10 text-slate-300 group-hover:text-white transition-colors relative z-10" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-100 mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed max-w-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950"></div>
        <div className="max-w-4xl mx-auto px-4 relative text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12 md:p-16 border-accent-500/20 bg-gradient-to-br from-slate-800/50 to-slate-900/80 shadow-[0_20px_60px_rgba(236,72,153,0.1)] relative overflow-hidden"
          >
            {/* Inner glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/10 to-accent-500/10 pointer-events-none"></div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight relative z-10">Ready to move in?</h2>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto relative z-10">Join thousands of students who have already found their perfect home away from home.</p>
            <Link to="/signup" className="btn-accent inline-flex text-lg px-10 py-4 relative z-10 shadow-[0_0_30px_rgba(236,72,153,0.3)]">
              Create Free Account <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
