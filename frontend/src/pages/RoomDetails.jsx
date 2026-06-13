import React, { useMemo, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Navbar from '../components/Navbar';
import { MapPin, Star, Sparkles, ArrowLeft, CheckCircle, User, Calendar, X, Filter, MessageSquare, ShieldCheck, Crown, Send } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { usePremium } from '../context/PremiumContext';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import ErrorBoundary from '../components/ErrorBoundary';

const createRoomIcon = () => {
  return new L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        width: 48px; height: 48px;
        background-color: #06b6d4;
        border: 4px solid white;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 8px 16px rgba(0,0,0,0.3);
        display: flex; justify-content: center; align-items: center;
      ">
        <div style="width: 16px; height: 16px; background: white; border-radius: 50%; transform: rotate(45deg);"></div>
      </div>
    `,
    iconSize: [48, 48],
    iconAnchor: [24, 48],
  });
};

const MOCK_REVIEWS = [
  { id: '1', name: "Aarav P.", avatar: "https://ui-avatars.com/api/?name=Aarav+P&background=3b82f6&color=fff", rating: 5, text: "WiFi speed was good for online classes, owner was helpful. Really loved the peace around here.", date: "2 days ago", badges: ["Student", "Verified Stay"] },
  { id: '2', name: "Neha S.", avatar: "https://ui-avatars.com/api/?name=Neha+S&background=ec4899&color=fff", rating: 3, text: "Mess food average but location perfect near college. Easy access to public transport.", date: "1 week ago", badges: ["Student"] },
  { id: '3', name: "Rohan D.", avatar: "https://ui-avatars.com/api/?name=Rohan+D&background=10b981&color=fff", rating: 4, text: "Good PG but washroom cleanliness could improve. The room size is great though and very airy.", date: "1 month ago", badges: ["Verified Stay", "Premium Member"] },
];

const RoomDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { premiumState } = usePremium();
  
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await api.get(`/listings/${id}`);
        setRoom({ ...res.data, id: res.data._id }); // mapping _id to id
      } catch (error) {
        console.error("Error fetching room", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  // Review System State
  const [reviews, setReviews] = useState([]);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, text: '', nickname: user?.name || '' });
  const [sortBy, setSortBy] = useState('newest');

  // Visit Booking State
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);
  const [visitForm, setVisitForm] = useState({
    date: '',
    time: '',
    note: '',
    purpose: 'Physical Visit'
  });

  useEffect(() => {
    const localReviews = localStorage.getItem(`room_${id}_reviews`);
    if (localReviews) {
      setReviews(JSON.parse(localReviews));
    } else {
      setReviews(MOCK_REVIEWS);
      localStorage.setItem(`room_${id}_reviews`, JSON.stringify(MOCK_REVIEWS));
    }
  }, [id]);

  if (!room) return null;

  // Review Stats Calculation
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0 ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews).toFixed(1) : 0;
  const ratingCounts = [5, 4, 3, 2, 1].map(stars => ({
    stars,
    count: reviews.filter(r => r.rating === stars).length,
    percent: totalReviews > 0 ? (reviews.filter(r => r.rating === stars).length / totalReviews) * 100 : 0
  }));

  // Sort Reviews
  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === 'highest') return b.rating - a.rating;
    if (sortBy === 'lowest') return a.rating - b.rating;
    return 0; // default order is assumed to be newest first
  });

  const handleWriteReviewClick = () => {
    if (premiumState.isPremium) {
      setIsReviewModalOpen(true);
    } else {
      setIsUpgradeModalOpen(true);
    }
  };

  const handleSubmitReview = () => {
    if (!newReview.text.trim()) return;
    
    const reviewObj = {
      id: Date.now().toString(),
      name: newReview.nickname || user?.name || 'Anonymous',
      avatar: `https://ui-avatars.com/api/?name=${newReview.nickname || user?.name || 'Anonymous'}&background=6366f1&color=fff`,
      rating: newReview.rating,
      text: newReview.text,
      date: 'Just now',
      badges: ["Verified Stay", "Premium Member"]
    };
    
    const updatedReviews = [reviewObj, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem(`room_${id}_reviews`, JSON.stringify(updatedReviews));
    setIsReviewModalOpen(false);
    setNewReview({ rating: 5, text: '', nickname: user?.name || '' });
  };

  const handleBookVisit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await api.post('/visits', {
        listingId: room.id,
        date: visitForm.date,
        time: visitForm.time,
        purpose: visitForm.purpose,
        note: visitForm.note
      });
      setIsVisitModalOpen(false);
      toast.success('Visit request sent to owner!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to book visit');
    }
  };

  const handleMessageOwner = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    try {
      // Get or create chat on backend
      const res = await api.post('/chats', { listingId: room.id });
      navigate(`/messages?listingId=${room.id}&chatId=${res.data._id}`);
    } catch (error) {
      console.error('Failed to create chat', error);
      toast.error('Failed to connect with owner');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 pt-24 pb-12 px-4 relative overflow-hidden">
        <Navbar />
        <div className="max-w-7xl mx-auto relative z-10 pointer-events-none mt-8 animate-pulse">
          <div className="w-32 h-6 bg-slate-800/80 rounded mb-6"></div>
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="h-[600px] bg-slate-800/40 border border-slate-700/50 rounded-3xl"></div>
            <div className="h-[600px] bg-slate-800/40 border border-slate-700/50 rounded-3xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!room) {
    return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-rose-400 font-bold text-xl">Room not found</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12 px-4 relative overflow-x-hidden font-sans text-slate-300">
      
      {/* Premium Ambient Background matching UI */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)]"></div>
      </div>

      <Navbar />
      
      <div className="max-w-7xl mx-auto relative z-10 pointer-events-auto">
        
        {/* Back Button */}
        <button onClick={() => navigate(-1)} className="mb-6 flex items-center text-slate-400 hover:text-white transition-colors group">
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Listings
        </button>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          
          {/* Left: Details */}
          <div className="space-y-6">
            {/* Image Gallery Header */}
            <div className="glass-card overflow-hidden border border-slate-700/50 bg-slate-800/40 backdrop-blur-xl rounded-3xl shadow-xl">
              <div className="relative">
                {room.images && room.images.length > 1 ? (
                  <div className="grid grid-cols-4 gap-1 h-80">
                    <div className="col-span-4 sm:col-span-3 relative h-full">
                      <img src={room.images[0]} alt={room.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="px-3 py-1.5 bg-slate-900/80 backdrop-blur text-sm font-bold text-white rounded-xl flex items-center border border-slate-700/50">
                          <Star className="w-4 h-4 text-amber-400 fill-amber-400 mr-1" /> {averageRating}
                        </span>
                        <span className="px-3 py-1.5 bg-emerald-500/90 backdrop-blur text-sm font-bold text-white rounded-xl flex items-center shadow-lg shadow-emerald-500/20">
                          <Sparkles className="w-4 h-4 mr-1" /> {room.match} Match
                        </span>
                      </div>
                    </div>
                    <div className="hidden sm:flex flex-col gap-1 h-full">
                      {room.images.slice(1, 4).map((img, i) => (
                        <div key={i} className="relative flex-1 h-full overflow-hidden group">
                          <img src={img} alt={`View ${i+1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                          {i === 2 && room.images.length > 4 && (
                            <div className="absolute inset-0 bg-slate-900/70 flex items-center justify-center cursor-pointer hover:bg-slate-900/50 transition-colors">
                              <span className="text-white font-bold text-lg">+{room.images.length - 4}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="h-80 relative">
                    <img src={room.images?.[0] || 'https://via.placeholder.com/800x400?text=No+Image'} alt={room.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1.5 bg-slate-900/80 backdrop-blur text-sm font-bold text-white rounded-xl flex items-center border border-slate-700/50">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400 mr-1" /> {averageRating}
                      </span>
                      <span className="px-3 py-1.5 bg-emerald-500/90 backdrop-blur text-sm font-bold text-white rounded-xl flex items-center shadow-lg shadow-emerald-500/20">
                        <Sparkles className="w-4 h-4 mr-1" /> {room.match} Match
                      </span>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-6 md:p-8 relative">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">{room.title}</h1>
                    <p className="text-slate-400 flex items-center text-base font-medium">
                      <MapPin className="w-4 h-4 mr-1 text-cyan-400" /> {room.location}
                    </p>
                    <p className="text-slate-300 mt-3 text-sm leading-relaxed max-w-xl">{room.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">₹{room.price}<span className="text-lg">/mo</span></p>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">{room.roomType}</p>
                    <p className="text-sm text-slate-400 font-semibold mt-1">Deposit: ₹{room.deposit}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {room.amenities.map((amenity, i) => (
                    <span key={i} className="px-3 py-1.5 bg-slate-800 border border-slate-700 text-slate-300 rounded-xl text-xs font-semibold flex items-center shadow-sm">
                      <CheckCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-400" /> {amenity}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setIsVisitModalOpen(true)}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-[1.02] active:scale-95 transition-transform flex items-center justify-center"
                  >
                    <Calendar className="w-5 h-5 mr-2" /> Book Visit
                  </button>
                  <button 
                    onClick={handleMessageOwner}
                    className="flex-1 px-6 py-4 rounded-xl border border-slate-600 bg-slate-800/50 hover:bg-slate-700 text-white font-semibold transition-colors shadow-sm flex items-center justify-center"
                  >
                    <MessageSquare className="w-5 h-5 mr-2" /> Message Owner
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Map */}
          <div className="h-[600px] glass-card p-2 border border-slate-700/50 bg-slate-800/40 backdrop-blur-xl rounded-3xl shadow-xl">
            <div className="w-full h-full rounded-2xl overflow-hidden relative z-0">
              <div className="absolute top-4 left-4 z-[400] px-4 py-2 border border-slate-700/80 bg-slate-900/90 backdrop-blur-md rounded-xl shadow-xl pointer-events-none">
                <p className="text-sm font-semibold text-white flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-cyan-400" /> Exact Location
                </p>
              </div>
              <ErrorBoundary>
                <MapContainer
                  center={[room.latitude, room.longitude]}
                  zoom={16}
                  style={{ height: '100%', width: '100%' }}
                  zoomControl={true}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                  />
                  <Marker position={[room.latitude, room.longitude]} icon={createRoomIcon()} />
                </MapContainer>
              </ErrorBoundary>
            </div>
          </div>

        </div>

        {/* --- FAKE REVIEW SYSTEM SECTION --- */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <MessageSquare className="w-6 h-6 mr-3 text-indigo-400" /> 
              Student Reviews
            </h2>
            <button 
              onClick={handleWriteReviewClick}
              className="bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 font-semibold px-5 py-2.5 rounded-xl transition-colors flex items-center text-sm"
            >
              Write a Review
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Left: Rating Summary */}
            <div className="lg:col-span-1">
              <div className="glass-card p-6 border border-slate-700/50 bg-slate-800/40 backdrop-blur-xl rounded-3xl shadow-lg sticky top-24">
                <div className="text-center mb-6 pb-6 border-b border-slate-700/50">
                  <h3 className="text-5xl font-black text-white mb-2">{averageRating}</h3>
                  <div className="flex justify-center items-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} className={`w-5 h-5 ${star <= Math.round(averageRating) ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
                    ))}
                  </div>
                  <p className="text-sm text-slate-400 font-medium">Based on {totalReviews} reviews</p>
                </div>
                
                <div className="space-y-3">
                  {ratingCounts.map((rating) => (
                    <div key={rating.stars} className="flex items-center text-sm">
                      <span className="w-12 text-slate-400 font-medium">{rating.stars} Stars</span>
                      <div className="flex-1 h-2 mx-3 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full"
                          style={{ width: `${rating.percent}%` }}
                        ></div>
                      </div>
                      <span className="w-8 text-right text-slate-500 font-medium">{rating.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Review List */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-semibold text-slate-400">{totalReviews} Reviews</span>
                <div className="flex items-center bg-slate-800 border border-slate-700 rounded-lg p-1">
                  <Filter className="w-4 h-4 text-slate-400 ml-2 mr-1" />
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent text-sm font-medium text-slate-300 focus:outline-none px-2 py-1 cursor-pointer"
                  >
                    <option value="newest">Newest First</option>
                    <option value="highest">Highest Rated</option>
                    <option value="lowest">Lowest Rated</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                {sortedReviews.map((review) => (
                  <motion.div 
                    key={review.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-6 border border-slate-700/50 bg-slate-800/30 backdrop-blur-md rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center">
                        <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full border-2 border-slate-700" />
                        <div className="ml-3">
                          <h4 className="text-white font-bold text-base flex items-center">
                            {review.name} 
                            {review.badges.includes("Verified Stay") && <ShieldCheck className="w-3.5 h-3.5 ml-1.5 text-emerald-400" title="Verified Stay" />}
                          </h4>
                          <p className="text-xs text-slate-500 flex items-center mt-0.5">
                            <Calendar className="w-3 h-3 mr-1" /> {review.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-0.5 bg-slate-900/50 px-2 py-1 rounded-lg border border-slate-700/50">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star key={star} className={`w-3.5 h-3.5 ${star <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-slate-300 text-sm leading-relaxed mb-4">
                      "{review.text}"
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {review.badges.map(badge => (
                        <span key={badge} className={`text-[10px] font-bold px-2 py-1 rounded border ${badge === 'Premium Member' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>
                          {badge}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Write Review Modal */}
      <AnimatePresence>
        {isReviewModalOpen && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-950 border border-slate-700 rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl relative"
            >
              <button 
                onClick={() => setIsReviewModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h2 className="text-2xl font-bold text-white mb-2">Write a Review</h2>
              <p className="text-slate-400 text-sm mb-6">Share your honest experience to help other students.</p>
              
              <div className="mb-6">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button 
                      key={star} 
                      onClick={() => setNewReview({...newReview, rating: star})}
                      className="focus:outline-none hover:scale-110 transition-transform"
                    >
                      <Star className={`w-8 h-8 ${star <= newReview.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-700 fill-slate-800'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Nickname (Optional)</label>
                <input 
                  type="text" 
                  value={newReview.nickname}
                  onChange={(e) => setNewReview({...newReview, nickname: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                  placeholder="How should we call you?"
                />
              </div>

              <div className="mb-6">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Your Review</label>
                <textarea 
                  value={newReview.text}
                  onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors h-32 resize-none"
                  placeholder="Tell us about the WiFi, food, owner behaviour, cleanliness..."
                ></textarea>
              </div>

              <button 
                onClick={handleSubmitReview}
                disabled={!newReview.text.trim()}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-3.5 rounded-xl shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:scale-[1.02] transition-transform flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4 mr-2" /> Submit Review
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Upgrade to Premium Modal */}
      <AnimatePresence>
        {isUpgradeModalOpen && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-950 border border-indigo-500/30 rounded-3xl p-6 md:p-8 w-full max-w-md shadow-2xl relative text-center overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
              
              <button 
                onClick={() => setIsUpgradeModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20">
                <Crown className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-3">Premium Required</h2>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                To maintain high-quality verified reviews, only Premium members can submit reviews for properties. Upgrade now to unlock this and many other features!
              </p>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsUpgradeModalOpen(false)}
                  className="flex-1 bg-slate-800 text-slate-300 font-bold py-3 rounded-xl border border-slate-700 hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => { setIsUpgradeModalOpen(false); navigate('/premium'); }}
                  className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-500/20 hover:scale-105 transition-transform"
                >
                  Get Premium
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Book Visit Modal */}
      <AnimatePresence>
        {isVisitModalOpen && (
          <div className="fixed inset-0 z-[600] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => setIsVisitModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden p-6"
            >
              <button 
                onClick={() => setIsVisitModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 p-2 rounded-full transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              
              <div className="text-center mb-6">
                <div className="mx-auto w-12 h-12 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center mb-3">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">Book a Visit</h3>
                <p className="text-slate-400 text-sm">Schedule a time to check out {room.title}</p>
              </div>

              <form onSubmit={handleBookVisit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Date</label>
                    <input 
                      type="date" 
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={visitForm.date}
                      onChange={(e) => setVisitForm({...visitForm, date: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Time</label>
                    <input 
                      type="time" 
                      required
                      value={visitForm.time}
                      onChange={(e) => setVisitForm({...visitForm, time: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Purpose</label>
                  <select 
                    value={visitForm.purpose}
                    onChange={(e) => setVisitForm({...visitForm, purpose: e.target.value})}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm"
                  >
                    <option value="Physical Visit">Physical Visit</option>
                    <option value="Video Tour">Video Tour</option>
                    <option value="Audio Call">Audio Call</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Note for Owner (Optional)</label>
                  <textarea 
                    rows="2"
                    value={visitForm.note}
                    onChange={(e) => setVisitForm({...visitForm, note: e.target.value})}
                    placeholder="E.g., I'll be coming with my parents"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-3.5 rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] mt-2"
                >
                  Send Request
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default RoomDetails;
