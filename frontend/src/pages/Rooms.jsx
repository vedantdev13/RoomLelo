import React, { useState, useMemo, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Navbar from '../components/Navbar';
import { Search, MapPin, Star, Sparkles, Heart, Scale } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-hot-toast';
import ErrorBoundary from '../components/ErrorBoundary';

const center = [21.1235, 78.9950]; // Lokmanya Nagar, Nagpur

// Fix leaflet icon issue by creating a custom div icon
const createCustomIcon = (isActive) => {
  return new L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        width: 36px; height: 36px;
        background-color: ${isActive ? '#06b6d4' : '#ec4899'};
        border: 3px solid white;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 4px 8px rgba(0,0,0,0.3);
        display: flex; justify-content: center; align-items: center;
      ">
        <div style="width: 12px; height: 12px; background: white; border-radius: 50%; transform: rotate(45deg);"></div>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36]
  });
};

const centerIcon = new L.divIcon({
  className: 'center-marker',
  html: `
    <div style="
      width: 24px; height: 24px;
      background-color: rgba(59, 130, 246, 0.4);
      border: 2px solid #60a5fa;
      border-radius: 50%;
    "></div>
  `,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

// Fix blank map issue: When container size changes, invalidate size
const MapResizeWrapper = () => {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => { map.invalidateSize(); }, 200);
  }, [map]);
  return null;
};

const Rooms = () => {
  const navigate = useNavigate();
  const [activeMarker, setActiveMarker] = useState(null);
  const [filter, setFilter] = useState('All');
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [savedRooms, setSavedRooms] = useState(JSON.parse(localStorage.getItem('savedRooms') || '[]'));
  const [compareRooms, setCompareRooms] = useState(JSON.parse(localStorage.getItem('compareRooms') || '[]'));

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await api.get('/listings');
        // Map _id to id to preserve existing localStorage structures
        const mapped = res.data.map(listing => ({ ...listing, id: listing._id }));
        setListings(mapped);
      } catch (error) {
        console.error('Error fetching listings', error);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, []);

  const toggleSave = (id, e) => {
    e.stopPropagation();
    let newSaved = [...savedRooms];
    if (newSaved.includes(id)) {
      newSaved = newSaved.filter(rId => rId !== id);
    } else {
      newSaved.push(id);
    }
    setSavedRooms(newSaved);
    localStorage.setItem('savedRooms', JSON.stringify(newSaved));
  };

  const toggleCompare = (id, e) => {
    e.stopPropagation();
    let newCompare = [...compareRooms];
    if (newCompare.includes(id)) {
      newCompare = newCompare.filter(rId => rId !== id);
    } else {
      if (newCompare.length >= 3) {
        toast.error('You can only compare up to 3 rooms.');
        return;
      }
      newCompare.push(id);
    }
    setCompareRooms(newCompare);
    localStorage.setItem('compareRooms', JSON.stringify(newCompare));
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const p = 0.017453292519943295;
    const c = Math.cos;
    const a = 0.5 - c((lat2 - lat1) * p)/2 + 
            c(lat1 * p) * c(lat2 * p) * 
            (1 - c((lon2 - lon1) * p))/2;
    return 12742 * Math.asin(Math.sqrt(a));
  };

  const filteredListings = useMemo(() => {
    if (filter === 'All') return listings;
    
    const radius = filter === '1km' ? 1 : filter === '3km' ? 3 : 5;
    return listings.filter(room => {
      const lat = Number(room.latitude);
      const lng = Number(room.longitude);
      
      // Defensive check for calculateDistance
      if (isNaN(lat) || isNaN(lng) || room.latitude == null || room.longitude == null) {
        return false; // Skip distance filtering if coordinates are invalid
      }
      
      const dist = calculateDistance(center[0], center[1], lat, lng);
      return dist <= radius;
    });
  }, [filter, listings]);

  return (
    <div className="h-[100dvh] bg-slate-950 flex flex-col overflow-hidden">
      <Navbar />
      
      <div className="flex-1 flex flex-col lg:flex-row pt-20 relative z-10 pointer-events-none">
        
        {/* Left Side: Listings List */}
        <div className="w-full lg:w-[45%] xl:w-[40%] flex flex-col border-r border-slate-800 bg-slate-900 z-10 pointer-events-auto h-full overflow-hidden">
          
          {/* Header & Filters */}
          <div className="p-6 border-b border-slate-800 bg-slate-900/95 backdrop-blur-md shrink-0">
            <h1 className="text-2xl font-bold text-slate-100 mb-2">Stays near Lokmanya Nagar</h1>
            <p className="text-slate-400 text-sm mb-4">Over {filteredListings.length} verified stays found.</p>
            
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {['All', 'Near me', '1km', '3km', '5km'].map((f) => (
                <button 
                  key={f}
                  onClick={() => setFilter(f === 'Near me' ? '1km' : f)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${
                    (filter === f || (filter === '1km' && f === 'Near me'))
                    ? 'bg-primary-500/20 border-primary-500 text-primary-400' 
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {f === 'All' ? 'All Areas' : f === 'Near me' ? 'Near Me' : `< ${f}`}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 pb-24 lg:pb-6">
            {loading ? (
              <div className="space-y-6">
                {[1, 2, 3].map(n => (
                  <div key={n} className="flex flex-col sm:flex-row gap-4 bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 animate-pulse">
                    <div className="sm:w-2/5 h-48 bg-slate-700/50"></div>
                    <div className="p-4 sm:p-5 sm:pl-0 flex-1 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <div className="w-16 h-4 bg-slate-700/50 rounded"></div>
                          <div className="w-20 h-5 bg-slate-700/50 rounded-full"></div>
                        </div>
                        <div className="w-3/4 h-6 bg-slate-700/50 rounded"></div>
                        <div className="w-1/2 h-4 bg-slate-700/50 rounded"></div>
                      </div>
                      <div className="flex justify-between items-end pt-3 border-t border-slate-700/50 mt-4">
                        <div className="w-24 h-7 bg-slate-700/50 rounded"></div>
                        <div className="flex gap-3">
                          <div className="w-20 h-7 bg-slate-700/50 rounded"></div>
                          <div className="w-24 h-7 bg-slate-700/50 rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredListings.length > 0 ? (
                filteredListings.map((room) => (
              <div 
                key={room.id}
                onMouseEnter={() => setActiveMarker(room.id)}
                onMouseLeave={() => setActiveMarker(null)}
                className={`flex flex-col sm:flex-row gap-4 bg-slate-800/50 rounded-2xl overflow-hidden border transition-all cursor-pointer ${
                  activeMarker === room.id ? 'border-primary-500 shadow-[0_0_20px_rgba(6,182,212,0.15)]' : 'border-slate-700/50 hover:border-slate-600'
                }`}
              >
                <div className="sm:w-2/5 h-48 sm:h-auto relative shrink-0">
                  <img src={room.images?.[0] || 'https://via.placeholder.com/400x250?text=No+Image'} alt={room.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 px-2 py-1 bg-slate-900/80 backdrop-blur text-xs font-bold text-white rounded flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {room.rating}
                  </div>
                  <button 
                    onClick={(e) => toggleSave(room.id, e)}
                    className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur transition-colors pointer-events-auto ${savedRooms.includes(room.id) ? 'bg-pink-500/20 text-pink-500' : 'bg-slate-900/50 text-slate-300 hover:text-pink-400'}`}
                  >
                    <Heart className={`w-4 h-4 ${savedRooms.includes(room.id) ? 'fill-pink-500' : ''}`} />
                  </button>
                </div>
                
                <div className="p-4 sm:p-5 sm:pl-0 flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-xs text-slate-400 uppercase tracking-wider">{room.roomType}</p>
                      <span className="text-xs font-semibold text-emerald-400 flex items-center bg-emerald-500/10 px-2 py-0.5 rounded-full shrink-0">
                        <Sparkles className="w-3 h-3 mr-1" /> {room.match} Match
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-100 mb-1 leading-tight truncate">{room.title}</h3>
                    <p className="text-sm text-slate-400 flex items-center mb-3 truncate">
                      <MapPin className="w-3 h-3 mr-1 shrink-0" /> <span className="truncate">{room.location}</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {Array.isArray(room.amenities) && room.amenities.slice(0, 3).map((amenity, i) => (
                        <span key={i} className="text-[10px] px-2 py-1 rounded bg-slate-700/50 text-slate-300 whitespace-nowrap">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-end pt-3 border-t border-slate-700/50 mt-auto">
                    <div>
                      <span className="text-xl font-bold text-slate-100">₹{room.price}/mo</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={(e) => toggleCompare(room.id, e)}
                        className={`pointer-events-auto flex items-center text-xs font-semibold px-2 py-1 rounded transition-colors ${compareRooms.includes(room.id) ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:text-cyan-400 bg-slate-800 border border-slate-700'}`}
                      >
                        <Scale className="w-3 h-3 mr-1" /> {compareRooms.includes(room.id) ? 'Added' : 'Compare'}
                      </button>
                      <button onClick={() => navigate(`/rooms/${room.id}`)} className="text-primary-400 text-sm font-semibold hover:text-primary-300 pointer-events-auto">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
              ) : (
                <div className="col-span-full py-12 text-center text-slate-400">
                  <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-slate-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">No rooms found</h3>
                  <p>Try adjusting your search or filters to find what you're looking for.</p>
                </div>
              )}
            
            {compareRooms.length > 0 && (
              <div className="sticky bottom-6 mx-auto max-w-sm glass-card border border-cyan-500/50 bg-slate-900/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl flex justify-between items-center pointer-events-auto z-50">
                <div>
                  <p className="text-white font-bold text-sm">{compareRooms.length} rooms selected</p>
                  <p className="text-xs text-slate-400">Select up to 3 to compare</p>
                </div>
                <button 
                  onClick={() => navigate('/compare')}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-xl text-sm transition-colors"
                >
                  Compare Now
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Map */}
        <div className="hidden lg:block lg:w-[55%] xl:w-[60%] h-full relative pointer-events-auto bg-[#1e293b] min-h-[500px]">
          <ErrorBoundary>
            <MapContainer 
              center={center} 
              zoom={15} 
              style={{ height: '100%', width: '100%', position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}
              zoomControl={false}
            >
              <MapResizeWrapper />
            {/* Dark Theme OSM Tiles - CartoDB Dark Matter */}
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            
            {/* Focus Center Marker */}
            <Marker position={center} icon={centerIcon} />

            {/* Room Markers */}
            {filteredListings.map(room => {
              const lat = Number(room.latitude);
              const lng = Number(room.longitude);
              
              // Validate coordinates defensively before creating Leaflet Marker
              if (isNaN(lat) || isNaN(lng) || room.latitude == null || room.longitude == null) {
                console.warn(`[Map Warning] Skipping marker for room ${room.id} (${room.title}): Invalid LatLng (${room.latitude}, ${room.longitude})`);
                return null;
              }

              return (
                <Marker
                  key={room.id}
                  position={[lat, lng]}
                  icon={createCustomIcon(activeMarker === room.id)}
                  eventHandlers={{
                    click: () => setActiveMarker(room.id)
                  }}
                >
                  <Popup closeButton={false} offset={[0, -20]} className="custom-popup">
                    <div className="p-1 max-w-[200px] bg-white rounded-lg shadow-xl cursor-pointer pointer-events-auto" onClick={() => navigate(`/rooms/${room.id}`)}>
                      <img src={room.images?.[0] || 'https://via.placeholder.com/400x250?text=No+Image'} alt={room.title} className="w-full h-24 object-cover rounded-lg mb-2" />
                      <h4 className="font-bold text-sm text-slate-900 leading-tight mb-1">{room.title}</h4>
                      <p className="text-xs font-semibold text-primary-600 mb-2">₹{room.price}/mo</p>
                      <button className="w-full bg-slate-900 text-white text-xs py-1.5 rounded font-medium">
                        View Details
                      </button>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
          </ErrorBoundary>
        </div>
      </div>

      {/* Global styles for leaflet popup reset */}
      <style>{`
        .leaflet-container {
          width: 100%;
          height: 100%;
        }
        .leaflet-popup-content-wrapper {
          background: transparent;
          box-shadow: none;
          padding: 0;
        }
        .leaflet-popup-tip-container {
          display: none;
        }
        .leaflet-popup-content {
          margin: 0;
        }
      `}</style>
    </div>
  );
};

export default Rooms;
