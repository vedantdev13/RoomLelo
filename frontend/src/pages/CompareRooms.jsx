import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { mockListings } from '../data/mockListings';
import { MapPin, Star, Sparkles, Scale, X, CheckCircle, Navigation, IndianRupee } from 'lucide-react';
import { motion } from 'framer-motion';

const CompareRooms = () => {
  const navigate = useNavigate();
  const [compareIds, setCompareIds] = useState([]);
  const [allListings, setAllListings] = useState([]);

  useEffect(() => {
    const customListings = JSON.parse(localStorage.getItem('customListings') || '[]');
    setAllListings([...customListings, ...mockListings]);
    
    const saved = JSON.parse(localStorage.getItem('compareRooms') || '[]');
    setCompareIds(saved);
  }, []);

  const compareListings = allListings.filter(room => compareIds.includes(room.id));

  const removeCompare = (id) => {
    const newCompare = compareIds.filter(rId => rId !== id);
    setCompareIds(newCompare);
    localStorage.setItem('compareRooms', JSON.stringify(newCompare));
  };

  const getDeposit = (priceStr) => {
    // Mock deposit as 2x rent
    const num = parseInt(priceStr.replace(/[^0-9]/g, ''));
    if (isNaN(num)) return 'Contact Owner';
    return `₹${(num * 2).toLocaleString('en-IN')}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12 font-sans text-slate-300 relative overflow-x-hidden">
      {/* Ambient Premium Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)]"></div>
      </div>

      <Navbar />

      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 mb-6 shadow-[0_0_30px_rgba(6,182,212,0.3)]">
            <Scale className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">Compare Stays</h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Side-by-side comparison to help you make the best choice.
          </p>
        </div>

        {compareListings.length > 0 ? (
          <div className="overflow-x-auto pb-8 custom-scrollbar">
            <div className="flex gap-6 min-w-max md:min-w-0 md:grid md:grid-cols-2 lg:grid-cols-3">
              {compareListings.map((room) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={room.id}
                  className="w-[320px] md:w-auto glass-card border border-slate-700/50 bg-slate-800/40 backdrop-blur-xl rounded-3xl overflow-hidden relative flex flex-col"
                >
                  <button 
                    onClick={() => removeCompare(room.id)}
                    className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-slate-900/80 backdrop-blur border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-rose-500 hover:border-rose-500 transition-all shadow-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="h-48 relative overflow-hidden shrink-0">
                    <img src={room.image} alt={room.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-white mb-2 leading-tight">{room.title}</h3>
                    <p className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-6">{room.type}</p>

                    <div className="space-y-6 flex-1">
                      
                      {/* Price Section */}
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Monthly Rent</p>
                        <p className="text-2xl font-black text-white">{room.price}</p>
                      </div>

                      {/* Deposit Section */}
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Estimated Deposit</p>
                        <p className="text-base font-semibold text-slate-300 flex items-center">
                          <IndianRupee className="w-3.5 h-3.5 mr-1 text-slate-500" /> {getDeposit(room.price)}
                        </p>
                      </div>

                      {/* Match Score */}
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-500 mb-2">AI Match Score</p>
                        <div className="flex items-center">
                          <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden mr-3">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: room.match }}></div>
                          </div>
                          <span className="text-sm font-bold text-emerald-400">{room.match}</span>
                        </div>
                      </div>

                      {/* Rating */}
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-500 mb-2">Rating</p>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-amber-400 fill-amber-400 mr-2" />
                          <span className="text-base font-bold text-white mr-2">{room.rating}</span>
                          <span className="text-xs font-medium text-slate-400">({room.reviews || 0} reviews)</span>
                        </div>
                      </div>

                      {/* Location */}
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-500 mb-2">Location</p>
                        <p className="text-sm font-medium text-slate-300 flex items-start">
                          <MapPin className="w-4 h-4 mr-2 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{room.location}</span>
                        </p>
                      </div>

                      {/* Amenities */}
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-500 mb-3">Key Amenities</p>
                        <div className="space-y-2">
                          {room.amenities.map(amenity => (
                            <div key={amenity} className="flex items-center text-sm font-medium text-slate-300">
                              <CheckCircle className="w-4 h-4 mr-2 text-emerald-500" /> {amenity}
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-700/50">
                      <button 
                        onClick={() => navigate(`/rooms/${room.id}`)}
                        className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center"
                      >
                        View Full Details <Navigation className="w-4 h-4 ml-2" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}

              {compareListings.length < 3 && (
                <div 
                  onClick={() => navigate('/rooms')}
                  className="w-[320px] md:w-auto h-full min-h-[500px] border-2 border-dashed border-slate-700 hover:border-cyan-500/50 rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-colors bg-slate-800/20"
                >
                  <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4">
                    <Scale className="w-8 h-8 text-slate-500" />
                  </div>
                  <p className="text-slate-400 font-semibold mb-2">Add another room</p>
                  <p className="text-xs text-slate-500">You can compare up to 3 rooms</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-24 h-24 rounded-full bg-slate-800/50 flex items-center justify-center mb-6 border border-slate-700">
              <Scale className="w-10 h-10 text-slate-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">No Rooms to Compare</h2>
            <p className="text-slate-400 mb-8 max-w-md text-center">Go to the listings page and click the Compare button on up to 3 rooms to see them side-by-side here.</p>
            <button 
              onClick={() => navigate('/rooms')}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-105 transition-transform"
            >
              Find Rooms
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompareRooms;
