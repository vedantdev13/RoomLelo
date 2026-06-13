import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, AlertTriangle, CheckCircle2, MessageSquare, Star } from 'lucide-react';
import { mockRoommates } from '../data/mockRoommates';

const RoommateMatch = () => {
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const [formData, setFormData] = useState({
    sleepTime: 'Normal (10 PM - 12 AM)',
    wakeTime: 'Normal (7 AM - 9 AM)',
    cleanliness: 'Average',
    foodPreference: 'Any',
    smoking: 'No',
    budget: 8000,
    personality: 'Ambivert'
  });

  const calculateMatches = () => {
    setIsAnalyzing(true);
    
    setTimeout(() => {
      // Smart Rule-Based Scoring Engine
      const scoredRoommates = mockRoommates.map(rm => {
        let score = 100; // Start perfect, deduct for differences
        let reasons = [];
        let warnings = [];

        // Sleep & Wake comparison
        if (rm.sleepTime !== formData.sleepTime) {
          score -= 15;
          warnings.push(`Different sleep schedule (${rm.sleepTime})`);
        } else {
          reasons.push('Matching sleep schedules');
        }

        if (rm.wakeTime !== formData.wakeTime) {
          score -= 10;
        }

        // Cleanliness
        if (rm.cleanliness !== formData.cleanliness) {
          if ((rm.cleanliness === 'Messy' && formData.cleanliness === 'Very Neat') || 
              (formData.cleanliness === 'Messy' && rm.cleanliness === 'Very Neat')) {
            score -= 25;
            warnings.push('Major cleanliness clash');
          } else {
            score -= 10;
          }
        } else {
          reasons.push(`${rm.cleanliness} lifestyle match`);
        }

        // Food
        if (formData.foodPreference !== 'Any' && rm.foodPreference !== 'Any' && formData.foodPreference !== rm.foodPreference) {
          score -= 15;
          warnings.push(`Food preference differs (${rm.foodPreference})`);
        } else {
          reasons.push('Compatible food habits');
        }

        // Smoking
        if (formData.smoking === 'No' && rm.smoking === 'Yes') {
          score -= 30; // Deal breaker for many
          warnings.push('Smokes');
        } else if (rm.smoking === formData.smoking) {
          score += 5;
        }

        // Budget Match
        if (Math.abs(rm.budget - formData.budget) <= 2000) {
          reasons.push('Similar budget range');
        } else {
          score -= 10;
        }

        // Personality
        if (formData.personality === rm.personality) {
          reasons.push(`Both are ${rm.personality}s`);
        } else if ((formData.personality === 'Introvert' && rm.personality === 'Extrovert') || 
                   (formData.personality === 'Extrovert' && rm.personality === 'Introvert')) {
          warnings.push('Opposite personalities');
          score -= 5;
        }

        score = Math.max(score, 10); // Floor at 10%

        return { ...rm, matchScore: score, matchReasons: reasons.slice(0, 2), matchWarnings: warnings.slice(0, 2) };
      });

      // Filter out low scores and sort
      const topMatches = scoredRoommates
        .filter(rm => rm.matchScore >= 40)
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 4);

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
              className="w-full glass-card p-8 md:p-12 rounded-3xl border-rose-500/30 shadow-[0_0_50px_rgba(244,63,94,0.1)] relative"
            >
              <div className="absolute top-0 right-0 p-4">
                 <span className="px-3 py-1 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full text-xs font-bold text-white uppercase tracking-wider flex items-center">
                    <Star className="w-3 h-3 mr-1 fill-white" /> Premium Feature
                 </span>
              </div>

              <div className="text-center mb-10 mt-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-rose-500/30">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-100 mb-2">Roommate Match</h1>
                <p className="text-slate-400">Find a flatmate whose lifestyle perfectly aligns with yours.</p>
              </div>

              <div className="space-y-8">
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <h3 className="text-xl font-semibold text-white mb-6 border-b border-slate-700/50 pb-2">Lifestyle Habits</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">When do you usually sleep?</label>
                        <select 
                          value={formData.sleepTime}
                          onChange={(e) => setFormData({...formData, sleepTime: e.target.value})}
                          className="w-full glass-input bg-slate-800"
                        >
                          <option>Early (Before 10 PM)</option>
                          <option>Normal (10 PM - 12 AM)</option>
                          <option>Late Night (After 12 AM)</option>
                          <option>Flexible</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">When do you wake up?</label>
                        <select 
                          value={formData.wakeTime}
                          onChange={(e) => setFormData({...formData, wakeTime: e.target.value})}
                          className="w-full glass-input bg-slate-800"
                        >
                          <option>Early (Before 7 AM)</option>
                          <option>Normal (7 AM - 9 AM)</option>
                          <option>Late (After 9 AM)</option>
                          <option>Flexible</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Cleanliness Level</label>
                        <select 
                          value={formData.cleanliness}
                          onChange={(e) => setFormData({...formData, cleanliness: e.target.value})}
                          className="w-full glass-input bg-slate-800"
                        >
                          <option>Very Neat</option>
                          <option>Average</option>
                          <option>Messy</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Smoking Preference</label>
                        <select 
                          value={formData.smoking}
                          onChange={(e) => setFormData({...formData, smoking: e.target.value})}
                          className="w-full glass-input bg-slate-800"
                        >
                          <option>No</option>
                          <option>Outside Only</option>
                          <option>Yes</option>
                        </select>
                      </div>
                    </div>
                    <div className="mt-8 flex justify-end">
                      <button onClick={() => setStep(2)} className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-rose-500/25">Next Step</button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <h3 className="text-xl font-semibold text-white mb-6 border-b border-slate-700/50 pb-2">Preferences</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Food Preference</label>
                        <select 
                          value={formData.foodPreference}
                          onChange={(e) => setFormData({...formData, foodPreference: e.target.value})}
                          className="w-full glass-input bg-slate-800"
                        >
                          <option>Any</option>
                          <option>Veg</option>
                          <option>Non-Veg</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Personality Type</label>
                        <select 
                          value={formData.personality}
                          onChange={(e) => setFormData({...formData, personality: e.target.value})}
                          className="w-full glass-input bg-slate-800"
                        >
                          <option>Introvert</option>
                          <option>Ambivert</option>
                          <option>Extrovert</option>
                        </select>
                      </div>
                    </div>

                    <div className="mb-8">
                      <label className="block text-sm font-medium text-slate-300 mb-2">Target Rent Budget (₹{formData.budget})</label>
                      <input 
                        type="range" 
                        min="2000" max="20000" step="500"
                        value={formData.budget}
                        onChange={(e) => setFormData({...formData, budget: parseInt(e.target.value)})}
                        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-500 mt-2"
                      />
                    </div>

                    <div className="flex justify-between mt-8">
                      <button onClick={() => setStep(1)} className="px-6 py-3 text-slate-400 hover:text-white transition-colors font-medium">Back</button>
                      <button onClick={calculateMatches} className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-rose-500/25 flex items-center group">
                        Find My Match <Users className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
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
                <div className="absolute inset-0 border-4 border-t-rose-500 border-r-pink-500 border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Users className="w-8 h-8 text-rose-400 animate-pulse" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Analyzing Compatibility...</h2>
              <p className="text-slate-400">Comparing your lifestyle habits with verified student profiles.</p>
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
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mr-3" /> Compatible Flatmates
                </h2>
                <p className="text-slate-400">Based on lifestyle, budget, and habits.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {results.map((rm, index) => (
                  <motion.div 
                    key={rm.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-card flex flex-col sm:flex-row overflow-hidden border-slate-700/50 bg-slate-800/60"
                  >
                    <div className="sm:w-1/3 relative">
                      <img src={rm.image} alt={rm.name} className="w-full h-48 sm:h-full object-cover" />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 to-transparent p-3 pt-12">
                        <span className={`px-2 py-1 backdrop-blur rounded text-white font-bold text-xs border flex items-center w-max ${
                          rm.matchScore >= 80 ? 'bg-emerald-500/80 border-emerald-400/50' : 
                          rm.matchScore >= 60 ? 'bg-amber-500/80 border-amber-400/50' : 
                          'bg-rose-500/80 border-rose-400/50'
                        }`}>
                          {rm.matchScore}% Match
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="text-xl font-bold text-slate-100">{rm.name}</h3>
                          <span className="text-xs text-slate-400 bg-slate-900 px-2 py-1 rounded">{rm.age} • {rm.gender}</span>
                        </div>
                        <p className="text-sm text-primary-400 mb-3">{rm.college} • {rm.course}</p>
                        
                        <div className="space-y-3 mb-4">
                          {rm.matchReasons.length > 0 && (
                            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2.5">
                              {rm.matchReasons.map((reason, i) => (
                                <p key={i} className="text-xs text-emerald-400 flex items-start leading-tight mb-1 last:mb-0">
                                  <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 shrink-0" /> {reason}
                                </p>
                              ))}
                            </div>
                          )}
                          
                          {rm.matchWarnings.length > 0 && (
                            <div className="bg-rose-500/10 border border-rose-500/20 rounded-lg p-2.5">
                              {rm.matchWarnings.map((warning, i) => (
                                <p key={i} className="text-xs text-rose-400 flex items-start leading-tight mb-1 last:mb-0">
                                  <AlertTriangle className="w-3.5 h-3.5 mr-1.5 shrink-0" /> {warning}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-700/50">
                        <div>
                          <p className="text-xs text-slate-400">Budget</p>
                          <span className="text-white font-bold">₹{rm.budget}</span>
                        </div>
                        <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center transition-colors">
                          <MessageSquare className="w-4 h-4 mr-2" /> Connect
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="text-center">
                <button onClick={() => { setResults(null); setStep(1); }} className="px-6 py-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors">
                  Adjust Preferences
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default RoommateMatch;
