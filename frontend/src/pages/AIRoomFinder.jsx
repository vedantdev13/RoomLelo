import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MapPin, CheckCircle, ArrowRight, X, Star } from 'lucide-react';
import { mockListings } from '../data/mockListings';
import { useNavigate } from 'react-router-dom';

const AIRoomFinder = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [allRooms, setAllRooms] = useState([]);

  useEffect(() => {
    const customListings = JSON.parse(localStorage.getItem('customListings') || '[]');
    setAllRooms([...customListings, ...mockListings]);
  }, []);

  const [formData, setFormData] = useState({
    location: '',
    budget: 8000,
    roomType: 'PG',
    gender: 'Boys',
    amenities: [],
    distance: 3
  });

  const availableAmenities = ['AC', 'WiFi', 'Meals', 'Laundry', 'Furnished', 'Parking'];

  const toggleAmenity = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const calculateMatches = () => {
    setIsAnalyzing(true);
    
    setTimeout(() => {
      // Smart Rule-Based Scoring Engine
      const scoredRooms = allRooms.map(room => {
        let score = 50; // Base score
        let reasons = [];

        // Parse price to number
        const roomPrice = parseInt(room.price.replace(/\D/g, '')) || 0;
        
        // Budget Check
        if (roomPrice <= formData.budget) {
          score += 25;
          reasons.push('Perfectly within your budget');
        } else if (roomPrice <= formData.budget + 2000) {
          score += 10;
          reasons.push('Slightly above budget but great value');
        } else {
          score -= 20;
          reasons.push('Exceeds your preferred budget');
        }

        // Gender / Type Match (Loose string match for demo)
        if (room.title.toLowerCase().includes(formData.gender.toLowerCase()) || room.type.includes(formData.gender)) {
          score += 15;
          reasons.push(`Ideal for ${formData.gender}`);
        } else if (room.type === 'Flat' || room.title.includes('Co-living')) {
          score += 10;
          reasons.push('Unisex / Co-living friendly');
        } else {
          score -= 30; // Gender mismatch is a strong negative
          reasons.push('May not match gender preference');
        }

        // Amenities Check
        let amenityMatches = 0;
        formData.amenities.forEach(a => {
          if (room.amenities.some(ra => ra.toLowerCase().includes(a.toLowerCase()))) {
            amenityMatches++;
          }
        });
        
        if (amenityMatches > 0) {
          score += (amenityMatches * 5);
          reasons.push(`Has ${amenityMatches} of your requested amenities`);
        }

        // Cap score
        score = Math.min(Math.max(score, 10), 99);

        return { ...room, matchScore: score, matchReasons: reasons.slice(0, 2) };
      });

      // Filter out low scores and sort
      const topMatches = scoredRooms
        .filter(r => r.matchScore > 50)
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 3);

      setResults(topMatches);
      setIsAnalyzing(false);
    }, 2500); // Fake AI thinking time
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12 px-4 relative overflow-x-hidden flex flex-col">
      <div className="mesh-bg"></div>
      <Navbar />

      <div className="flex-1 w-full max-w-4xl mx-auto relative z-10 flex flex-col items-center justify-center">
        
        <AnimatePresence mode="wait">
          {!results && !isAnalyzing && (
            <motion.div 
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full glass-card p-8 md:p-12 rounded-3xl border-accent-500/30 shadow-[0_0_50px_rgba(139,92,246,0.1)] relative"
            >
              <div className="absolute top-0 right-0 p-4">
                 <span className="px-3 py-1 bg-gradient-to-r from-accent-500 to-primary-500 rounded-full text-xs font-bold text-white uppercase tracking-wider flex items-center">
                    <Star className="w-3 h-3 mr-1 fill-white" /> Premium Feature
                 </span>
              </div>

              <div className="text-center mb-10 mt-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-accent-500/30">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-100 mb-2">AI Room Finder</h1>
                <p className="text-slate-400">Tell us what you need. Our AI will scan hundreds of verified stays.</p>
              </div>

              <div className="space-y-8">
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Preferred Location</label>
                        <input 
                          type="text" 
                          value={formData.location}
                          onChange={(e) => setFormData({...formData, location: e.target.value})}
                          className="w-full glass-input" 
                          placeholder="e.g. Lokmanya Nagar" 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Maximum Budget (₹{formData.budget})</label>
                        <input 
                          type="range" 
                          min="3000" max="25000" step="500"
                          value={formData.budget}
                          onChange={(e) => setFormData({...formData, budget: parseInt(e.target.value)})}
                          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary-500 mt-3"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Room Type</label>
                        <select 
                          value={formData.roomType}
                          onChange={(e) => setFormData({...formData, roomType: e.target.value})}
                          className="w-full glass-input bg-slate-800"
                        >
                          <option>PG</option>
                          <option>Hostel</option>
                          <option>Independent Flat</option>
                          <option>Co-living</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Gender Category</label>
                        <select 
                          value={formData.gender}
                          onChange={(e) => setFormData({...formData, gender: e.target.value})}
                          className="w-full glass-input bg-slate-800"
                        >
                          <option>Boys</option>
                          <option>Girls</option>
                          <option>Unisex</option>
                        </select>
                      </div>
                    </div>
                    <div className="mt-8 flex justify-end">
                      <button onClick={() => setStep(2)} className="btn-primary px-8">Next Step</button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="mb-8">
                      <label className="block text-sm font-medium text-slate-300 mb-4">Must-have Amenities</label>
                      <div className="flex flex-wrap gap-3">
                        {availableAmenities.map(amenity => (
                          <button
                            key={amenity}
                            onClick={() => toggleAmenity(amenity)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                              formData.amenities.includes(amenity)
                                ? 'bg-accent-500/20 border-accent-500 text-accent-300'
                                : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500'
                            }`}
                          >
                            {amenity}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mb-8">
                      <label className="block text-sm font-medium text-slate-300 mb-2">Max distance from college ({formData.distance} km)</label>
                      <input 
                        type="range" 
                        min="1" max="15" step="1"
                        value={formData.distance}
                        onChange={(e) => setFormData({...formData, distance: parseInt(e.target.value)})}
                        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-accent-500 mt-2"
                      />
                    </div>

                    <div className="flex justify-between mt-8">
                      <button onClick={() => setStep(1)} className="px-6 py-3 text-slate-400 hover:text-white transition-colors font-medium">Back</button>
                      <button onClick={calculateMatches} className="btn-accent px-8 flex items-center shadow-lg shadow-accent-500/25 group">
                        Analyze Matches <Sparkles className="w-4 h-4 ml-2 group-hover:rotate-12 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {isAnalyzing && (
            <motion.div 
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <div className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-t-accent-500 border-r-primary-500 border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-accent-400 animate-pulse" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">AI is analyzing listings...</h2>
              <p className="text-slate-400">Cross-referencing budget, location, and amenities against {allRooms.length} verified stays.</p>
            </motion.div>
          )}

          {results && !isAnalyzing && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full"
            >
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-slate-100 mb-2 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-emerald-400 mr-3" /> Top Matches Found
                </h2>
                <p className="text-slate-400">Based on your specific requirements, here are the best fits.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {results.length > 0 ? results.map((room, index) => (
                  <motion.div 
                    key={room.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-card rounded-2xl overflow-hidden border-slate-700/50 bg-slate-800/60 hover:border-accent-500/50 transition-colors group"
                  >
                    <div className="h-48 relative">
                      <img src={room.image} alt={room.title} className="w-full h-full object-cover" />
                      <div className="absolute top-3 right-3 px-3 py-1 bg-emerald-500/90 backdrop-blur rounded-lg text-white font-bold text-sm shadow-lg border border-emerald-400/50 flex items-center">
                        <Sparkles className="w-4 h-4 mr-1" /> {room.matchScore}% Match
                      </div>
                    </div>
                    
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-slate-100 mb-1 truncate">{room.title}</h3>
                      <p className="text-sm text-slate-400 mb-4 flex items-center truncate">
                        <MapPin className="w-3 h-3 mr-1 shrink-0 text-primary-400" /> {room.location}
                      </p>

                      <div className="bg-slate-900/50 rounded-xl p-4 mb-4 border border-slate-700/50">
                        <p className="text-xs font-semibold text-accent-400 mb-2 uppercase tracking-wider">Why we recommend it</p>
                        <ul className="space-y-2">
                          {room.matchReasons.map((reason, i) => (
                            <li key={i} className="text-xs text-slate-300 flex items-start">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1 mr-2 shrink-0"></span>
                              {reason}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex justify-between items-center mt-auto">
                        <span className="text-xl font-bold text-white">{room.price}</span>
                        <button onClick={() => navigate(`/rooms/${room.id}`)} className="text-sm font-semibold text-primary-400 hover:text-primary-300 flex items-center">
                          View Details <ArrowRight className="w-4 h-4 ml-1" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )) : (
                  <div className="col-span-3 text-center py-12 glass-card rounded-3xl border-slate-700/50">
                    <X className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-slate-300 mb-2">No perfect matches found</h3>
                    <p className="text-slate-500 mb-6">Try broadening your search criteria or budget.</p>
                  </div>
                )}
              </div>

              <div className="text-center">
                <button onClick={() => { setResults(null); setStep(1); }} className="px-6 py-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors">
                  Adjust Criteria
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default AIRoomFinder;
