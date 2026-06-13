import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { mockListings } from '../data/mockListings';
import { MapPin, Star, Sparkles, Heart, BookmarkX, ArrowRight } from 'lucide-react';

const SavedRooms = () => {
  const navigate = useNavigate();
  const [savedRooms, setSavedRooms] = useState([]);
  const [allListings, setAllListings] = useState([]);

  useEffect(() => {
    const customListings = JSON.parse(localStorage.getItem('customListings') || '[]');
    setAllListings([...customListings, ...mockListings]);
    
    const saved = JSON.parse(localStorage.getItem('savedRooms') || '[]');
    setSavedRooms(saved);
  }, []);

  const savedListings = allListings.filter(room => savedRooms.includes(room.id));

  const removeSave = (id, e) => {
    e.stopPropagation();
    const newSaved = savedRooms.filter(rId => rId !== id);
    setSavedRooms(newSaved);
    localStorage.setItem('savedRooms', JSON.stringify(newSaved));
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12 font-sans text-slate-300 relative overflow-x-hidden">
      {/* Ambient Premium Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] bg-rose-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)]"></div>
      </div>

      <Navbar />

      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 mb-6 shadow-[0_0_30px_rgba(236,72,153,0.3)]">
            <Heart className="w-8 h-8 text-white fill-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">Your Wishlist</h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            You have {savedListings.length} saved rooms. Review them before making your final choice.
          </p>
        </div>

        {savedListings.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedListings.map(room => (
              <div 
                key={room.id}
                className="glass-card flex flex-col bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl overflow-hidden hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.1)] transition-all cursor-pointer group"
                onClick={() => navigate(`/rooms/${room.id}`)}
              >
                <div className="h-56 relative overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent z-10 pointer-events-none"></div>
                  <img src={room.image} alt={room.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  
                  <div className="absolute top-4 left-4 z-20 px-2 py-1 bg-slate-900/80 backdrop-blur text-xs font-bold text-white rounded-lg flex items-center shadow-lg border border-slate-700/50">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 mr-1" /> {room.rating}
                  </div>
                  
                  <button 
                    onClick={(e) => removeSave(room.id, e)}
                    className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-900/60 backdrop-blur border border-slate-700 hover:bg-rose-500/20 hover:border-rose-500 hover:text-rose-400 text-pink-500 transition-colors shadow-lg"
                    title="Remove from wishlist"
                  >
                    <Heart className="w-4 h-4 fill-pink-500 group-hover:fill-rose-400" />
                  </button>
                </div>
                
                <div className="p-6 flex-1 flex flex-col justify-between z-20 relative bg-slate-900/40">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{room.type}</p>
                      <span className="text-xs font-bold text-emerald-400 flex items-center bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                        <Sparkles className="w-3.5 h-3.5 mr-1.5" /> {room.match} Match
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-pink-400 transition-colors">{room.title}</h3>
                    <p className="text-sm text-slate-400 flex items-center mb-4">
                      <MapPin className="w-4 h-4 mr-1 text-slate-500" /> {room.location}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {room.amenities.slice(0, 3).map((amenity, i) => (
                        <span key={i} className="text-[10px] font-semibold px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                          {amenity}
                        </span>
                      ))}
                      {room.amenities.length > 3 && (
                        <span className="text-[10px] font-semibold px-2.5 py-1 rounded-md bg-slate-800 text-slate-400 border border-slate-700">
                          +{room.amenities.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-end pt-4 border-t border-slate-700/50 mt-auto">
                    <div>
                      <p className="text-xs text-slate-500 font-semibold mb-0.5">Rent</p>
                      <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400">{room.price}</span>
                    </div>
                    <div className="flex items-center text-sm font-bold text-white group-hover:text-pink-400 transition-colors">
                      View Details <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-24 h-24 rounded-full bg-slate-800/50 flex items-center justify-center mb-6 border border-slate-700">
              <BookmarkX className="w-10 h-10 text-slate-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">No Saved Rooms Yet</h2>
            <p className="text-slate-400 mb-8 max-w-md text-center">Start exploring and hit the heart icon on any property to save it to your wishlist for later.</p>
            <button 
              onClick={() => navigate('/rooms')}
              className="bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:scale-105 transition-transform"
            >
              Explore Rooms
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedRooms;
