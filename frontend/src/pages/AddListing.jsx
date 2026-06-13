import React, { useState, useRef, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Navbar from '../components/Navbar';
import { MapPin, CheckCircle2, Search, UploadCloud, X } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-hot-toast';

const defaultCenter = [21.1235, 78.9950]; // Lokmanya Nagar

const createMarkerIcon = () => {
  return new L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        width: 36px; height: 36px;
        background-color: #ec4899;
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
    iconAnchor: [18, 36]
  });
};

// Component to dynamically update map center
const MapUpdater = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, 16);
  }, [center, map]);
  return null;
};

// Custom OpenStreetMap Nominatim Autocomplete
const NominatimAutocomplete = ({ onSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef(null);

  const searchAddress = async (text) => {
    if (!text) {
      setResults([]);
      return;
    }
    try {
      const res = await axios.get(`https://nominatim.openstreetmap.org/search`, {
        params: {
          q: text,
          format: 'json',
          addressdetails: 1,
          limit: 5
        }
      });
      setResults(res.data);
      setIsOpen(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    const text = e.target.value;
    setQuery(text);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      searchAddress(text);
    }, 500);
  };

  const handleSelect = (place) => {
    setQuery(place.display_name);
    setIsOpen(false);
    onSelect([parseFloat(place.lat), parseFloat(place.lon)], place.display_name);
  };

  return (
    <div className="relative w-full z-10">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          value={query}
          onChange={handleChange}
          onFocus={() => { if (results.length > 0) setIsOpen(true); }}
          onBlur={() => setTimeout(() => setIsOpen(false), 200)}
          className="w-full glass-input pl-12"
          placeholder="Search neighborhood or address..."
        />
      </div>
      {isOpen && results.length > 0 && (
        <ul className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-2xl z-[1000]">
          {results.map((place) => (
            <li
              key={place.place_id}
              onClick={() => handleSelect(place)}
              className="px-4 py-3 hover:bg-slate-700 cursor-pointer text-slate-200 border-b border-slate-700/50 last:border-0 text-sm truncate"
            >
              {place.display_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const AddListing = () => {
  const navigate = useNavigate();
  const [markerPosition, setMarkerPosition] = useState(defaultCenter);
  const [addressName, setAddressName] = useState('Lokmanya Nagar, Nagpur');
  const markerRef = useRef(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'Hostel',
    genderPreference: 'Any',
    rent: '',
    deposit: '',
    amenities: 'WiFi, Geyser, RO Water'
  });
  const [selectedImages, setSelectedImages] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDragEnd = () => {
    const marker = markerRef.current;
    if (marker != null) {
      const { lat, lng } = marker.getLatLng();
      setMarkerPosition([lat, lng]);
      setAddressName('Custom Pinned Location');
    }
  };

  const handlePlaceSelect = (position, name) => {
    setMarkerPosition(position);
    setAddressName(name);
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = [position.coords.latitude, position.coords.longitude];
          setMarkerPosition(pos);
          setAddressName('Current Location');
        },
        () => toast.error("Error getting location. Please allow location access.")
      );
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (selectedImages.length + files.length > 5) {
      setError('You can only upload a maximum of 5 images.');
      return;
    }
    setError('');
    setSelectedImages([...selectedImages, ...files]);
  };

  const removeImage = (index) => {
    setSelectedImages(selectedImages.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setError('');
    const { title, description, type, genderPreference, rent, deposit, amenities } = formData;

    if (!title || !description || !type || !rent || !deposit) {
      setError('Please fill in all required fields.');
      return;
    }

    if (selectedImages.length === 0) {
      setError('Please upload at least 1 image.');
      return;
    }

    setLoading(true);
    try {
      const submitData = new FormData();
      submitData.append('title', title);
      submitData.append('description', description);
      submitData.append('roomType', type);
      submitData.append('genderPreference', genderPreference);
      submitData.append('location', addressName.split(',')[0]);
      submitData.append('price', Number(rent));
      submitData.append('deposit', Number(deposit));
      submitData.append('latitude', markerPosition[0]);
      submitData.append('longitude', markerPosition[1]);
      submitData.append('amenities', amenities); // backend splits this
      
      selectedImages.forEach(file => {
        submitData.append('images', file);
      });

      await api.post('/listings', submitData);
      
      toast.success('Listing created successfully!');
      navigate('/my-listings');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.details || err.response?.data?.error || 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 pt-24 pb-12 px-4 relative overflow-x-hidden">
      <div className="mesh-bg"></div>
      <Navbar />
      
      <div className="max-w-4xl mx-auto relative z-10 pointer-events-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-100 mb-2">List Your Property</h1>
          <p className="text-slate-400">Pin the exact location so students can find you easily.</p>
        </div>

        <div className="glass-card p-6 md:p-8 border-slate-700/50 bg-slate-800/60 shadow-xl">
          {error && <div className="mb-6 p-4 bg-rose-500/20 border border-rose-500/50 rounded-xl text-rose-400 font-medium">{error}</div>}
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Form Fields Dummy */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Property Name</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full glass-input" 
                  placeholder="e.g. Premium Boys Hostel" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
                <textarea 
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full glass-input h-24 resize-none" 
                  placeholder="Describe your property..." 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Property Type</label>
                  <select 
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value})}
                    className="w-full glass-input bg-slate-800"
                  >
                    <option>Hostel</option>
                    <option>PG</option>
                    <option>Flat</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Gender Preference</label>
                  <select 
                    value={formData.genderPreference}
                    onChange={e => setFormData({...formData, genderPreference: e.target.value})}
                    className="w-full glass-input bg-slate-800"
                  >
                    <option>Any</option>
                    <option>Boys</option>
                    <option>Girls</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Rent / Month</label>
                  <input 
                    type="number" 
                    value={formData.rent}
                    onChange={e => setFormData({...formData, rent: e.target.value})}
                    className="w-full glass-input" 
                    placeholder="₹" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Deposit</label>
                  <input 
                    type="number" 
                    value={formData.deposit}
                    onChange={e => setFormData({...formData, deposit: e.target.value})}
                    className="w-full glass-input" 
                    placeholder="₹" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Amenities (comma separated)</label>
                <input 
                  type="text" 
                  value={formData.amenities}
                  onChange={e => setFormData({...formData, amenities: e.target.value})}
                  className="w-full glass-input" 
                  placeholder="e.g. WiFi, AC, TV" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Property Images (Max 5)</label>
                <div className="border-2 border-dashed border-slate-600 hover:border-cyan-500 bg-slate-800/50 rounded-2xl p-6 transition-colors text-center relative group">
                  <input 
                    type="file" 
                    multiple 
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center justify-center pointer-events-none">
                    <UploadCloud className="w-10 h-10 text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
                    <p className="text-slate-300 font-medium">Click or drag images here to upload</p>
                    <p className="text-slate-500 text-xs mt-1">Supports JPG, PNG, WEBP (Max 5MB each)</p>
                  </div>
                </div>
                
                {selectedImages.length > 0 && (
                  <div className="grid grid-cols-5 gap-3 mt-4">
                    {selectedImages.map((file, idx) => (
                      <div key={idx} className="relative h-16 rounded-lg overflow-hidden border border-slate-700 group">
                        <img src={URL.createObjectURL(file)} alt="preview" className="w-full h-full object-cover" />
                        <button 
                          onClick={() => removeImage(idx)}
                          className="absolute top-1 right-1 bg-rose-500 text-white p-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Hidden coordinates display for user to see it works */}
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700/50 flex flex-col justify-center">
               <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center"><CheckCircle2 className="w-5 h-5 mr-2 text-emerald-400" /> Location Captured</h3>
               <div className="space-y-3">
                 <div className="flex justify-between border-b border-slate-700/50 pb-2">
                   <span className="text-slate-400">Latitude</span>
                   <span className="text-slate-200 font-mono">{markerPosition[0].toFixed(6)}</span>
                 </div>
                 <div className="flex justify-between border-b border-slate-700/50 pb-2">
                   <span className="text-slate-400">Longitude</span>
                   <span className="text-slate-200 font-mono">{markerPosition[1].toFixed(6)}</span>
                 </div>
               </div>
               <p className="text-xs text-slate-500 mt-4 text-center">Drag the marker on the map to update coordinates.</p>
            </div>
          </div>

          <div className="h-px w-full bg-slate-700/50 my-8"></div>

          {/* Location Picker Map Area */}
          <div>
            <h3 className="text-lg font-bold text-slate-200 mb-4">Pinpoint Location</h3>
            
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 relative z-[200]">
                <div className="flex-1">
                  <NominatimAutocomplete onSelect={handlePlaceSelect} />
                </div>
                <button 
                  onClick={handleGetCurrentLocation}
                  className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-200 hover:bg-slate-700 transition-colors flex items-center justify-center shrink-0"
                >
                  <MapPin className="w-4 h-4 mr-2 text-primary-400" /> Use Current Location
                </button>
              </div>
              
              <div className="relative rounded-xl overflow-hidden border border-slate-700 shadow-xl h-[400px] z-0">
                <MapContainer 
                  center={markerPosition} 
                  zoom={15} 
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                  />
                  <MapUpdater center={markerPosition} />
                  <Marker
                    position={markerPosition}
                    draggable={true}
                    eventHandlers={{ dragend: handleDragEnd }}
                    ref={markerRef}
                    icon={createMarkerIcon()}
                  />
                </MapContainer>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button onClick={handleSubmit} disabled={loading} className="btn-primary w-full sm:w-auto px-8 cursor-pointer z-50 relative pointer-events-auto disabled:opacity-50">
              {loading ? 'Submitting...' : 'Submit Listing'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddListing;
