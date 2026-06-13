import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Home, Edit, Trash2, MapPin, Search, X, UploadCloud } from 'lucide-react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const MyListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingRoom, setEditingRoom] = useState(null);
  const [editData, setEditData] = useState({});
  const [selectedImages, setSelectedImages] = useState([]);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const fetchMyListings = async () => {
    try {
      const res = await api.get('/my-listings');
      setListings(res.data);
    } catch (error) {
      console.error('Error fetching my listings', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyListings();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await api.delete(`/listings/${id}`);
        setListings(listings.filter(listing => listing._id !== id));
        toast.success('Listing deleted successfully');
      } catch (error) {
        toast.error('Failed to delete listing');
        console.error(error);
      }
    }
  };

  const handleEditClick = (room) => {
    setEditingRoom(room);
    setEditData({
      title: room.title,
      description: room.description || '',
      roomType: room.roomType || 'Hostel',
      genderPreference: room.genderPreference || 'Any',
      price: room.price || '',
      deposit: room.deposit || '',
      amenities: room.amenities?.join(', ') || ''
    });
    setSelectedImages([]);
  };

  const handleEditSubmit = async () => {
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('title', editData.title);
      formData.append('description', editData.description);
      formData.append('roomType', editData.roomType);
      formData.append('genderPreference', editData.genderPreference);
      formData.append('price', editData.price);
      formData.append('deposit', editData.deposit);
      formData.append('amenities', editData.amenities);
      
      if (selectedImages.length > 0) {
        selectedImages.forEach(file => {
          formData.append('images', file);
        });
      }
      
      const res = await api.put(`/listings/${editingRoom._id}`, formData);
      
      setListings(listings.map(l => l._id === editingRoom._id ? res.data : l));
      setEditingRoom(null);
      toast.success('Listing updated successfully!');
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || 'Failed to update listing');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12 px-4 relative overflow-x-hidden text-slate-300">
      <div className="mesh-bg"></div>
      <Navbar />
      
      <div className="max-w-6xl mx-auto relative z-10 pointer-events-auto">
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-100 flex items-center">
              <Home className="w-8 h-8 mr-3 text-cyan-400" />
              My Listings
            </h1>
            <p className="text-slate-400 mt-2">Manage your listed properties and see their performance.</p>
          </div>
          <button 
            onClick={() => navigate('/add-listing')}
            className="btn-primary"
          >
            Add New Property
          </button>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(n => (
              <div key={n} className="glass-card border border-slate-700/50 bg-slate-800/40 rounded-2xl overflow-hidden h-[340px] animate-pulse">
                <div className="h-48 bg-slate-700/50"></div>
                <div className="p-5 space-y-3">
                  <div className="flex justify-between">
                    <div className="w-1/3 h-4 bg-slate-700/50 rounded"></div>
                    <div className="w-1/4 h-5 bg-slate-700/50 rounded"></div>
                  </div>
                  <div className="w-3/4 h-6 bg-slate-700/50 rounded"></div>
                  <div className="w-1/2 h-4 bg-slate-700/50 rounded"></div>
                  <div className="flex gap-2 mt-4 pt-4 border-t border-slate-700/50">
                     <div className="flex-1 h-9 bg-slate-700/50 rounded-lg"></div>
                     <div className="w-9 h-9 bg-slate-700/50 rounded-lg"></div>
                     <div className="w-9 h-9 bg-slate-700/50 rounded-lg"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : listings.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map(room => (
              <div key={room._id} className="glass-card border border-slate-700/50 bg-slate-800/40 rounded-2xl overflow-hidden hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all">
                <div className="h-48 relative">
                  <img src={room.images?.[0] || 'https://via.placeholder.com/400x250?text=No+Image'} alt={room.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur px-2 py-1 rounded text-xs font-bold text-emerald-400 border border-emerald-500/20">
                    {room.available ? 'Available' : 'Booked'}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-xs text-slate-400 uppercase tracking-wider">{room.roomType}</p>
                    <span className="text-lg font-bold text-cyan-400">₹{room.price}/mo</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1 truncate">{room.title}</h3>
                  <p className="text-sm text-slate-400 flex items-center mb-4">
                    <MapPin className="w-3.5 h-3.5 mr-1" /> {room.location}
                  </p>
                  
                  <div className="flex gap-2 mt-4 pt-4 border-t border-slate-700/50">
                    <button 
                      onClick={() => navigate(`/rooms/${room._id}`)}
                      className="flex-1 bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold py-2 rounded-lg transition-colors flex justify-center items-center"
                    >
                      View Details
                    </button>
                    <button 
                      onClick={() => handleEditClick(room)}
                      className="p-2 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-400 border border-indigo-500/30 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(room._id)}
                      className="p-2 bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card py-20 text-center border border-slate-700/50 bg-slate-800/30 rounded-3xl">
            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-slate-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No Properties Listed</h3>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">You haven't listed any properties yet. Start listing to connect with students instantly.</p>
            <button 
              onClick={() => navigate('/add-listing')}
              className="btn-primary"
            >
              List Your First Property
            </button>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingRoom && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700/50 rounded-2xl max-w-2xl w-full p-6 my-8 relative">
            <button onClick={() => setEditingRoom(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold text-white mb-6">Edit Listing</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
                <input type="text" value={editData.title} onChange={e => setEditData({...editData, title: e.target.value})} className="w-full glass-input" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Price / mo</label>
                  <input type="number" value={editData.price} onChange={e => setEditData({...editData, price: e.target.value})} className="w-full glass-input" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Deposit</label>
                  <input type="number" value={editData.deposit} onChange={e => setEditData({...editData, deposit: e.target.value})} className="w-full glass-input" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
                <textarea value={editData.description} onChange={e => setEditData({...editData, description: e.target.value})} className="w-full glass-input h-24" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Replace Images (Optional, Max 5)</label>
                <input 
                  type="file" multiple accept="image/*"
                  onChange={e => setSelectedImages(Array.from(e.target.files).slice(0, 5))}
                  className="w-full glass-input file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-cyan-500/20 file:text-cyan-400 hover:file:bg-cyan-500/30"
                />
                <p className="text-xs text-slate-500 mt-1">Leave empty to keep existing images.</p>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button onClick={() => setEditingRoom(null)} className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800">Cancel</button>
              <button onClick={handleEditSubmit} disabled={saving} className="px-5 py-2.5 rounded-xl bg-cyan-500 text-white font-bold hover:bg-cyan-400 disabled:opacity-50">
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyListings;
