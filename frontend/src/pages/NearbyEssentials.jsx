import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Search, MapPin, Navigation, Star, Clock, Filter, ShoppingCart, Coffee, Bus, Cross, Pill, Dumbbell, GraduationCap, Store, Crosshair } from 'lucide-react';
import Navbar from '../components/Navbar';
import { toast } from 'react-hot-toast';

// Fix Leaflet default marker icon issue in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Icons for Categories
const createCustomIcon = (color) => {
  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
};

const categoryConfig = {
  'Grocery': { icon: ShoppingCart, color: 'text-blue-500', bg: 'bg-blue-500/10', marker: createCustomIcon('blue') },
  'Mess / Food': { icon: Coffee, color: 'text-orange-500', bg: 'bg-orange-500/10', marker: createCustomIcon('orange') },
  'Bus Stop': { icon: Bus, color: 'text-slate-400', bg: 'bg-slate-400/10', marker: createCustomIcon('grey') },
  'Hospital': { icon: Cross, color: 'text-red-500', bg: 'bg-red-500/10', marker: createCustomIcon('red') },
  'Pharmacy': { icon: Pill, color: 'text-green-500', bg: 'bg-green-500/10', marker: createCustomIcon('green') },
  'Gym': { icon: Dumbbell, color: 'text-violet-500', bg: 'bg-violet-500/10', marker: createCustomIcon('violet') },
  'College': { icon: GraduationCap, color: 'text-amber-500', bg: 'bg-amber-500/10', marker: createCustomIcon('gold') }
};

const MOCK_LOCATION = { lat: 21.1118, lng: 79.0305 }; // Lokmanya Nagar, Nagpur

const mockPlaces = [
  { id: 1, name: "Reliance Smart Point", category: "Grocery", lat: 21.1125, lng: 79.0310, distance: 0.3, rating: 4.2, address: "Hingna Road, Lokmanya Nagar", openNow: true },
  { id: 2, name: "Annapurna Mess", category: "Mess / Food", lat: 21.1105, lng: 79.0290, distance: 0.4, rating: 4.5, address: "Near YCCE, Lokmanya Nagar", openNow: true },
  { id: 3, name: "Lokmanya Nagar Bus Stop", category: "Bus Stop", lat: 21.1115, lng: 79.0315, distance: 0.1, rating: 3.8, address: "Main Road, Lokmanya Nagar", openNow: true },
  { id: 4, name: "Lata Mangeshkar Hospital", category: "Hospital", lat: 21.1080, lng: 79.0250, distance: 1.2, rating: 4.1, address: "Digdoh Hills, Hingna Road", openNow: true },
  { id: 5, name: "Apollo Pharmacy", category: "Pharmacy", lat: 21.1120, lng: 79.0300, distance: 0.2, rating: 4.0, address: "Lokmanya Nagar Square", openNow: true },
  { id: 6, name: "Gold's Gym", category: "Gym", lat: 21.1140, lng: 79.0350, distance: 0.8, rating: 4.6, address: "Subhash Nagar, Nagpur", openNow: false },
  { id: 7, name: "YCCE College", category: "College", lat: 21.1090, lng: 79.0260, distance: 1.0, rating: 4.3, address: "Hingna Road, Wanadongri", openNow: true },
  { id: 8, name: "Ganesh Supermarket", category: "Grocery", lat: 21.1130, lng: 79.0280, distance: 0.5, rating: 4.1, address: "Lokmanya Nagar, Phase 2", openNow: false },
  { id: 9, name: "Student's Cafe & Mess", category: "Mess / Food", lat: 21.1100, lng: 79.0320, distance: 0.6, rating: 4.7, address: "Near Metro Station, Lokmanya Nagar", openNow: true },
  { id: 10, name: "City Hospital", category: "Hospital", lat: 21.1150, lng: 79.0380, distance: 1.5, rating: 3.9, address: "Subhash Nagar Road", openNow: true },
];

// Helper component to center map on marker click or list click
function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: true, duration: 1 });
  }, [center, zoom, map]);
  return null;
}

const NearbyEssentials = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [distanceFilter, setDistanceFilter] = useState(5); // max km
  const [openNowOnly, setOpenNowOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [mapCenter, setMapCenter] = useState([MOCK_LOCATION.lat, MOCK_LOCATION.lng]);
  const [activePlace, setActivePlace] = useState(null);
  
  // Custom Hook or logic for filtering
  const filteredPlaces = mockPlaces.filter(place => {
    const matchCategory = activeCategory === 'All' || place.category === activeCategory;
    const matchDistance = place.distance <= distanceFilter;
    const matchOpen = openNowOnly ? place.openNow : true;
    const matchSearch = place.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        place.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchDistance && matchOpen && matchSearch;
  });

  const handlePlaceClick = (place) => {
    setActivePlace(place);
    setMapCenter([place.lat, place.lng]);
  };

  const getDirections = (lat, lng) => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
  };

  const locateUser = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // For demo, we still use mock location as center to not lose our mock data bounds
          // But in a real app: setMapCenter([position.coords.latitude, position.coords.longitude]);
          setMapCenter([MOCK_LOCATION.lat, MOCK_LOCATION.lng]);
          toast.success("Location detected! (Mocking to Lokmanya Nagar for demo data)");
        },
        () => toast.error("Location access denied.")
      );
    }
  };

  return (
    <div className="h-[100dvh] bg-slate-950 flex flex-col font-sans text-slate-300 overflow-hidden">
      <Navbar />

      <div className="flex-1 flex flex-col lg:flex-row pt-20">
        
        {/* Left Sidebar - Filters & List (Zomato Style) */}
        <div className="w-full lg:w-[450px] xl:w-[500px] h-full flex flex-col bg-slate-900 border-r border-slate-800 z-10 shadow-2xl relative">
          
          {/* Header & Search */}
          <div className="p-5 border-b border-slate-800">
            <h1 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Store className="w-6 h-6 mr-2 text-sky-500" /> Nearby Essentials
            </h1>
            
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-500" />
              </div>
              <input
                type="text"
                placeholder="Search places, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/50 transition-all"
              />
            </div>

            {/* Quick Filters */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-medium text-slate-300">Lokmanya Nagar, Nagpur</span>
              </div>
              <button onClick={locateUser} className="text-xs text-sky-400 hover:text-sky-300 flex items-center font-medium bg-sky-500/10 px-2 py-1 rounded-md">
                <Crosshair className="w-3 h-3 mr-1" /> Locate Me
              </button>
            </div>

            {/* Filter Chips */}
            <div className="flex flex-wrap gap-2 mb-4">
              <button 
                onClick={() => setOpenNowOnly(!openNowOnly)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${openNowOnly ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'}`}
              >
                Open Now
              </button>
              
              <select 
                value={distanceFilter} 
                onChange={(e) => setDistanceFilter(Number(e.target.value))}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700 focus:outline-none cursor-pointer hover:bg-slate-700 transition-colors"
              >
                <option value={1}>Within 1 km</option>
                <option value={3}>Within 3 km</option>
                <option value={5}>Within 5 km</option>
              </select>
            </div>

            {/* Category Scroll */}
            <div className="flex overflow-x-auto pb-2 scrollbar-hide gap-2">
              <button 
                onClick={() => setActiveCategory('All')}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeCategory === 'All' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'}`}
              >
                All
              </button>
              {Object.keys(categoryConfig).map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap flex items-center px-4 py-2 rounded-xl text-sm font-semibold transition-all border ${activeCategory === cat ? 'bg-slate-800 border-sky-500 text-white shadow-lg' : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'}`}
                >
                  {React.createElement(categoryConfig[cat].icon, { className: `w-4 h-4 mr-2 ${activeCategory === cat ? categoryConfig[cat].color : ''}` })}
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Place List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {filteredPlaces.length === 0 ? (
              <div className="text-center text-slate-500 mt-10">
                <Store className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>No places found matching your filters.</p>
              </div>
            ) : (
              filteredPlaces.map(place => (
                <motion.div 
                  key={place.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => handlePlaceClick(place)}
                  className={`glass-card p-4 rounded-2xl cursor-pointer transition-all border ${activePlace?.id === place.id ? 'border-sky-500 bg-slate-800/80 shadow-lg shadow-sky-500/10' : 'border-slate-700/50 bg-slate-800/40 hover:bg-slate-800/60'}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mr-3 ${categoryConfig[place.category].bg}`}>
                        {React.createElement(categoryConfig[place.category].icon, { className: `w-5 h-5 ${categoryConfig[place.category].color}` })}
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base leading-tight">{place.name}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{place.category}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-center bg-slate-900 px-2 py-0.5 rounded-md border border-slate-700 mb-1">
                        <Star className="w-3 h-3 text-amber-400 mr-1 fill-amber-400" />
                        <span className="text-xs font-bold text-white">{place.rating}</span>
                      </div>
                      <span className="text-[10px] font-medium text-slate-500">{place.distance} km</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-xs text-slate-400 mb-3 mt-2">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span className="truncate">{place.address}</span>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-700/50">
                    <div className="flex items-center">
                      {place.openNow ? (
                        <span className="flex items-center text-xs font-semibold text-emerald-400"><Clock className="w-3 h-3 mr-1" /> Open Now</span>
                      ) : (
                        <span className="flex items-center text-xs font-semibold text-rose-400"><Clock className="w-3 h-3 mr-1" /> Closed</span>
                      )}
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); getDirections(place.lat, place.lng); }}
                      className="text-xs font-semibold text-sky-400 hover:text-white hover:bg-sky-500 transition-colors px-3 py-1.5 rounded-lg border border-sky-500/30 flex items-center"
                    >
                      <Navigation className="w-3 h-3 mr-1" /> Directions
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Right Side - Map */}
        <div className="flex-1 relative h-[50vh] lg:h-auto bg-slate-800 z-0">
          <MapContainer 
            center={mapCenter} 
            zoom={15} 
            style={{ height: '100%', width: '100%' }}
            zoomControl={false}
          >
            {/* Using a dark themed tile layer */}
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            />
            
            <ChangeView center={mapCenter} zoom={activePlace ? 16 : 15} />

            {/* Current Location Marker */}
            <Marker position={[MOCK_LOCATION.lat, MOCK_LOCATION.lng]}>
              <Popup>
                <div className="text-center">
                  <strong>You are here</strong><br/>Lokmanya Nagar
                </div>
              </Popup>
            </Marker>

            {/* Place Markers */}
            {filteredPlaces.map((place) => (
              <Marker 
                key={place.id} 
                position={[place.lat, place.lng]}
                icon={categoryConfig[place.category].marker}
                eventHandlers={{
                  click: () => setActivePlace(place),
                }}
              >
                <Popup>
                  <div className="p-1 min-w-[200px]">
                    <div className="flex items-center mb-2">
                       <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-2 ${categoryConfig[place.category].bg}`}>
                          {React.createElement(categoryConfig[place.category].icon, { className: `w-4 h-4 ${categoryConfig[place.category].color}` })}
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-800 text-sm leading-tight m-0">{place.name}</h3>
                          <p className="text-[10px] text-slate-500 m-0">{place.category}</p>
                        </div>
                    </div>
                    
                    <p className="text-xs text-slate-600 mb-2">{place.address}</p>
                    
                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-200">
                      <div className="flex items-center bg-amber-100 px-1.5 py-0.5 rounded text-amber-700 font-bold text-xs">
                        <Star className="w-3 h-3 mr-1 fill-amber-500" /> {place.rating}
                      </div>
                      <button 
                        onClick={() => getDirections(place.lat, place.lng)}
                        className="bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold py-1 px-2 rounded flex items-center transition-colors"
                      >
                        <Navigation className="w-3 h-3 mr-1" /> Go
                      </button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {/* Map Overlay Controls - Optional, for looks */}
          <div className="absolute top-4 right-4 z-[400] glass-card px-4 py-2 rounded-xl border border-slate-700/50 bg-slate-900/80 backdrop-blur-md shadow-lg pointer-events-none">
             <span className="text-xs font-bold text-white flex items-center">
                <Store className="w-4 h-4 mr-2 text-sky-400" /> Showing {filteredPlaces.length} places
             </span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NearbyEssentials;
