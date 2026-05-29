import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Wifi, Car, Shield, Zap, Waves, Dumbbell, MapPin, BedDouble, Bath, Square,
  ChevronLeft, ChevronRight, X, Phone, Calendar, Clock, Maximize2, Compass, CheckCircle, Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import propertiesData from '../data/properties.json';
import PropertyCard from '../components/PropertyCard';
import MortgageCalculator from '../components/MortgageCalculator';
import { useFavorites } from '../context/FavoritesContext';

export default function PropertyDetail() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  
  // Find current property
  const property = useMemo(() => {
    return propertiesData.find((p) => p.id === id);
  }, [id]);

  // States
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  
  // Visit Form States
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [visitorMessage, setVisitorMessage] = useState('');
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  // Map layer toggle state
  const [mapLayer, setMapLayer] = useState('street'); // 'street', 'satellite'
  const [mapZoom, setMapZoom] = useState(14);

  // Scroll to top on property change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setActiveImageIdx(0);
    setIsFormSubmitted(false);
  }, [id]);

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24 bg-slate-50">
        <h2 className="text-xl font-bold text-slate-900">Property not found</h2>
        <p className="text-slate-500 mt-2">The listing you are searching for might have been sold or removed.</p>
        <Link to="/listings" className="mt-4 bg-slate-950 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-900 transition-all">
          Back to Listings
        </Link>
      </div>
    );
  }

  const { title, price, location, type, beds, baths, size, images, features, description, status, isNew, isHot, coordinates } = property;

  // Format Price
  const formattedPrice = price.toLocaleString('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  // Feature to Icon Map
  const getFeatureIcon = (feature) => {
    switch (feature) {
      case 'Wi-Fi': return <Wifi className="h-5 w-5" />;
      case 'Parking': return <Car className="h-5 w-5" />;
      case 'Security': return <Shield className="h-5 w-5" />;
      case 'Generator': return <Zap className="h-5 w-5" />;
      case 'Swimming Pool': return <Waves className="h-5 w-5" />;
      case 'Gym': return <Dumbbell className="h-5 w-5" />;
      default: return <CheckCircle className="h-5 w-5" />;
    }
  };

  // Find similar properties (same type or location, excluding current)
  const similarProperties = propertiesData
    .filter((p) => p.id !== id && (p.type === type || p.location.includes(location.split(',')[1])))
    .slice(0, 3);

  // Lightbox navigation
  const openLightbox = (index) => {
    setLightboxIdx(index);
    setIsLightboxOpen(true);
  };

  const nextLightboxImage = (e) => {
    e.stopPropagation();
    setLightboxIdx((prev) => (prev + 1) % images.length);
  };

  const prevLightboxImage = (e) => {
    e.stopPropagation();
    setLightboxIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  // Handle visit scheduling form submit
  const handleScheduleVisit = (e) => {
    e.preventDefault();
    setIsFormSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400 mb-6">
          <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
          <Link to="/listings" className="hover:text-amber-500 transition-colors">Properties</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
          <span className="text-slate-600 truncate max-w-xs">{title}</span>
        </div>

        {/* Title Header Panel */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide text-white ${
                status === 'For Sale' ? 'bg-slate-950' : 'bg-indigo-600'
              }`}>
                {status}
              </span>
              {isNew && <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wide bg-amber-500 text-slate-950">New Listing</span>}
              {isHot && <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wide bg-rose-600 text-white">Hot Deal</span>}
              <span className="px-2.5 py-1 rounded bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider">{type}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">{title}</h1>
            <div className="flex items-center text-slate-500 text-sm mt-3">
              <MapPin className="h-4.5 w-4.5 text-amber-500 shrink-0 mr-1.5" />
              <span>{location}</span>
            </div>
          </div>
          <div className="lg:text-right shrink-0 flex flex-col items-end gap-3">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Asking Price</p>
              <p className="text-3xl font-black text-slate-900 mt-1">
                {formattedPrice}
                {status === 'For Rent' && <span className="text-base font-normal text-slate-500"> / year</span>}
              </p>
              <p className="text-xs text-slate-400 font-medium mt-1">*(Verified title details complete)</p>
            </div>
            {/* Favorite Toggle Button */}
            <button
              onClick={() => toggleFavorite(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 font-bold text-sm transition-all ${
                isFavorite(id)
                  ? 'bg-rose-50 border-rose-400 text-rose-500 hover:bg-rose-100'
                  : 'bg-white border-slate-200 text-slate-500 hover:border-rose-400 hover:text-rose-500'
              }`}
              aria-label={isFavorite(id) ? 'Remove from saved' : 'Save property'}
            >
              <Heart className={`h-4 w-4 transition-all ${ isFavorite(id) ? 'fill-rose-500 text-rose-500' : '' }`} />
              {isFavorite(id) ? 'Saved' : 'Save Property'}
            </button>
          </div>
        </div>

        {/* Image Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-10">
          {/* Main Large Image */}
          <div className="relative lg:col-span-3 aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100 shadow-sm group">
            <img
              src={images[activeImageIdx]}
              alt={title}
              className="w-full h-full object-cover cursor-pointer"
              onClick={() => openLightbox(activeImageIdx)}
            />
            {/* Magnifier icon button */}
            <button
              onClick={() => openLightbox(activeImageIdx)}
              className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-sm hover:bg-amber-500 text-white hover:text-slate-950 p-2.5 rounded-full shadow-lg transition-colors"
              aria-label="Zoom photo"
            >
              <Maximize2 className="h-5 w-5" />
            </button>
          </div>

          {/* Thumbnails list */}
          <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-none">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIdx(idx)}
                className={`relative aspect-[4/3] w-24 sm:w-28 lg:w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 border-2 transition-all ${
                  activeImageIdx === idx ? 'border-amber-500 scale-[0.98]' : 'border-transparent hover:border-slate-300'
                }`}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                <div className={`absolute inset-0 transition-opacity ${activeImageIdx === idx ? 'bg-transparent' : 'bg-black/10'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Main Body Split Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left / Center content columns */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Core Specs Bar */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm grid grid-cols-3 gap-4 text-center">
              {beds > 0 ? (
                <div className="flex flex-col items-center">
                  <BedDouble className="h-6 w-6 text-amber-500 mb-1.5" />
                  <span className="text-slate-900 font-extrabold text-lg">{beds}</span>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mt-0.5">Bedrooms</span>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <Square className="h-6 w-6 text-amber-500 mb-1.5" />
                  <span className="text-slate-900 font-extrabold text-lg">HQ</span>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mt-0.5">Office</span>
                </div>
              )}
              <div className="flex flex-col items-center border-x border-slate-100">
                <Bath className="h-6 w-6 text-amber-500 mb-1.5" />
                <span className="text-slate-900 font-extrabold text-lg">{baths}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mt-0.5">Bathrooms</span>
              </div>
              <div className="flex flex-col items-center">
                <Square className="h-6 w-6 text-amber-500 mb-1.5" />
                <span className="text-slate-900 font-extrabold text-lg">{size}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mt-0.5">Square Meters</span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-slate-950 mb-4 pb-2 border-b border-slate-50">Property Description</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-light whitespace-pre-line">
                {description}
              </p>
            </div>

            {/* Features list */}
            <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-slate-950 mb-6 pb-2 border-b border-slate-50">Features & Amenities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-slate-700 bg-slate-50 rounded-xl p-3.5 border border-slate-100/60">
                    <div className="text-amber-500 bg-amber-500/10 p-2 rounded-lg shrink-0">
                      {getFeatureIcon(feature)}
                    </div>
                    <span className="text-xs font-semibold text-slate-800">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stylized GIS Map Placeholder */}
            <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-50">
                <h3 className="text-xl font-bold text-slate-950 flex items-center gap-2">
                  <Compass className="h-5 w-5 text-amber-500" /> Location Mapping
                </h3>
                <div className="flex gap-1.5 bg-slate-50 border border-slate-150 p-1 rounded-lg text-xs">
                  <button
                    onClick={() => setMapLayer('street')}
                    className={`px-2.5 py-1 font-bold rounded ${mapLayer === 'street' ? 'bg-slate-950 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                  >
                    Street Map
                  </button>
                  <button
                    onClick={() => setMapLayer('satellite')}
                    className={`px-2.5 py-1 font-bold rounded ${mapLayer === 'satellite' ? 'bg-slate-950 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                  >
                    Satellite Map
                  </button>
                </div>
              </div>

              {/* Styled Interactive SVG Map Frame */}
              <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-inner flex items-center justify-center">
                {mapLayer === 'street' ? (
                  /* Custom SVG vector street map of Lagos neighborhood representation */
                  <svg className="w-full h-full" viewBox="0 0 800 450" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="800" height="450" fill="#E8ECE9" />
                    
                    {/* Water bodies (lagoon) */}
                    <path d="M 0 0 L 800 0 L 800 120 C 720 120, 680 90, 520 140 C 440 165, 340 180, 240 150 C 120 110, 80 180, 0 160 Z" fill="#A5C9EB" />
                    
                    {/* Secondary roads grid */}
                    <line x1="50" y1="0" x2="50" y2="450" stroke="#FFFFFF" strokeWidth="6" />
                    <line x1="200" y1="0" x2="200" y2="450" stroke="#FFFFFF" strokeWidth="6" />
                    <line x1="450" y1="0" x2="450" y2="450" stroke="#FFFFFF" strokeWidth="6" />
                    <line x1="680" y1="0" x2="680" y2="450" stroke="#FFFFFF" strokeWidth="6" />
                    <line x1="0" y1="280" x2="800" y2="280" stroke="#FFFFFF" strokeWidth="6" />
                    <line x1="0" y1="380" x2="800" y2="380" stroke="#FFFFFF" strokeWidth="6" />
                    
                    {/* Primary Expressways */}
                    <path d="M 0 200 C 250 200, 300 240, 520 220 C 650 205, 710 180, 800 220" stroke="#FFDF79" strokeWidth="12" strokeLinecap="round" />
                    <path d="M 0 200 C 250 200, 300 240, 520 220 C 650 205, 710 180, 800 220" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" strokeDasharray="6 6" />

                    {/* Neighborhood blocks buildings */}
                    <rect x="70" y="295" width="45" height="35" rx="4" fill="#D2DCD2" />
                    <rect x="130" y="295" width="55" height="35" rx="4" fill="#D2DCD2" />
                    <rect x="220" y="295" width="90" height="50" rx="4" fill="#D2DCD2" />
                    <rect x="330" y="295" width="45" height="35" rx="4" fill="#D2DCD2" />
                    
                    <rect x="70" y="395" width="60" height="40" rx="4" fill="#D2DCD2" />
                    <rect x="150" y="395" width="35" height="40" rx="4" fill="#D2DCD2" />
                    <rect x="470" y="295" width="90" height="65" rx="4" fill="#D9DFD9" />
                    <rect x="580" y="295" width="80" height="50" rx="4" fill="#D2DCD2" />
                    
                    {/* Waterfront parks */}
                    <path d="M 300 160 C 350 165, 380 170, 420 155 L 430 200 L 290 200 Z" fill="#C5DDC5" />
                    <text x="335" y="185" fill="#6A856A" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Lekki Park</text>
                    
                    {/* Map Labels */}
                    <text x="530" y="240" fill="#B59640" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Admiralty Way</text>
                    <text x="695" y="415" fill="#889588" fontSize="11" fontWeight="bold" fontFamily="sans-serif">Phase 1</text>
                    <text x="15" y="60" fill="#4B6680" fontSize="13" fontWeight="bold" fontFamily="sans-serif">Lagos Lagoon</text>

                    {/* Radar Pulse surrounding the marker */}
                    <circle cx="400" cy="225" r="30" fill="none" stroke="#D4AF37" strokeWidth="1.5" opacity="0.8">
                      <animate attributeName="r" values="10;60" dur="2.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.8;0" dur="2.5s" repeatCount="indefinite" />
                    </circle>
                    
                    {/* Map Marker Pin */}
                    <g transform="translate(390, 203)">
                      <path d="M10 0 C4.5 0 0 4.5 0 10 C0 17.5 10 28 10 28 C10 28 20 17.5 20 10 C20 4.5 15.5 0 10 0 Z" fill="#0F172A" />
                      <circle cx="10" cy="10" r="5" fill="#D4AF37" />
                    </g>
                  </svg>
                ) : (
                  /* Custom satellite mapping styled overlay */
                  <div className="absolute inset-0 w-full h-full bg-slate-900 flex items-center justify-center">
                    <img
                      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
                      alt="Satellite View"
                      className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
                    />
                    <div className="absolute inset-0 bg-teal-950/20" />
                    
                    {/* SVG grids overlaying satellite layout */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 450" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Grid Lines */}
                      <path d="M 0 150 L 800 150 M 0 300 L 800 300 M 200 0 L 200 450 M 400 0 L 400 450 M 600 0 L 600 450" stroke="#FFFFFF" strokeWidth="0.5" opacity="0.2" />
                      
                      {/* Radar scan pulse */}
                      <circle cx="400" cy="225" r="40" fill="none" stroke="#D4AF37" strokeWidth="2" opacity="0.9" />
                      <circle cx="400" cy="225" r="8" fill="#D4AF37" />
                    </svg>
                  </div>
                )}

                {/* HUD Overlay details */}
                <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-sm px-3.5 py-2.5 rounded-xl text-white text-[11px] font-mono border border-slate-800 shadow-md">
                  <p className="text-amber-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span> GPS LOCK
                  </p>
                  <p>LAT: {coordinates.lat.toFixed(4)}° N</p>
                  <p>LNG: {coordinates.lng.toFixed(4)}° E</p>
                  <p className="text-[10px] text-slate-400 mt-1">Zone: Lagos Island / Mainland</p>
                </div>

                {/* Zoom Controls HUD */}
                <div className="absolute top-4 right-4 flex flex-col space-y-1">
                  <button
                    onClick={() => setMapZoom(z => Math.min(18, z + 1))}
                    className="w-8 h-8 bg-slate-950/80 backdrop-blur-sm text-white rounded-lg flex items-center justify-center font-bold border border-slate-800 hover:bg-amber-500 hover:text-slate-950 transition-colors"
                  >
                    +
                  </button>
                  <button
                    onClick={() => setMapZoom(z => Math.max(10, z - 1))}
                    className="w-8 h-8 bg-slate-950/80 backdrop-blur-sm text-white rounded-lg flex items-center justify-center font-bold border border-slate-800 hover:bg-amber-500 hover:text-slate-950 transition-colors"
                  >
                    -
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Right Sidebar sticky Widget CTA */}
          <div className="space-y-6">
            
            {/* CTA Booking Card */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md sticky top-24">
              <h3 className="text-lg font-extrabold text-slate-950 mb-5">Book a Property Viewing</h3>
              
              <AnimatePresence mode="wait">
                {!isFormSubmitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleScheduleVisit}
                    className="space-y-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Full Name */}
                    <div>
                      <label htmlFor="vis-name" className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Full Name</label>
                      <input
                        id="vis-name"
                        type="text"
                        required
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder="e.g. Kola Ibrahim"
                        className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl py-2 px-3 text-xs focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="vis-email" className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Email Address</label>
                      <input
                        id="vis-email"
                        type="email"
                        required
                        value={visitorEmail}
                        onChange={(e) => setVisitorEmail(e.target.value)}
                        placeholder="e.g. visitor@domain.com"
                        className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl py-2 px-3 text-xs focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label htmlFor="vis-phone" className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Phone Number</label>
                      <input
                        id="vis-phone"
                        type="tel"
                        required
                        value={visitorPhone}
                        onChange={(e) => setVisitorPhone(e.target.value)}
                        placeholder="e.g. +234 803 123 4567"
                        className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl py-2 px-3 text-xs focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Date and Time Fields Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="vis-date" className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5 flex items-center">
                          <Calendar className="h-3 w-3 mr-1 text-slate-400 shrink-0" /> Date
                        </label>
                        <input
                          id="vis-date"
                          type="date"
                          required
                          value={visitDate}
                          onChange={(e) => setVisitDate(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl py-2 px-3 text-xs focus:outline-none text-slate-700 cursor-pointer"
                        />
                      </div>
                      <div>
                        <label htmlFor="vis-time" className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5 flex items-center">
                          <Clock className="h-3 w-3 mr-1 text-slate-400 shrink-0" /> Time
                        </label>
                        <select
                          id="vis-time"
                          required
                          value={visitTime}
                          onChange={(e) => setVisitTime(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl py-2 px-3 text-xs focus:outline-none text-slate-700 cursor-pointer"
                        >
                          <option value="">Time...</option>
                          <option value="09:00 AM">09:00 AM</option>
                          <option value="11:00 AM">11:00 AM</option>
                          <option value="01:00 PM">01:00 PM</option>
                          <option value="03:00 PM">03:00 PM</option>
                          <option value="05:00 PM">05:00 PM</option>
                        </select>
                      </div>
                    </div>

                    {/* Custom Message */}
                    <div>
                      <label htmlFor="vis-msg" className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Note (Optional)</label>
                      <textarea
                        id="vis-msg"
                        rows="2"
                        value={visitorMessage}
                        onChange={(e) => setVisitorMessage(e.target.value)}
                        placeholder="Any questions or special requests..."
                        className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl py-2 px-3 text-xs focus:outline-none resize-none transition-colors"
                      />
                    </div>

                    {/* Submit CTA */}
                    <button
                      type="submit"
                      className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs transition-colors shadow-md active:scale-[0.98]"
                    >
                      Schedule Private Tour
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    className="py-6 text-center space-y-4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="bg-emerald-100 text-emerald-600 p-3.5 rounded-full inline-block">
                      <CheckCircle className="h-10 w-10 mx-auto" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-900">Tour Request Sent!</h4>
                      <p className="text-slate-500 text-xs mt-1.5 leading-relaxed font-light px-2">
                        Thank you, **{visitorName}**. We have scheduled your viewing for **{visitDate}** at **{visitTime}**.
                      </p>
                      <p className="text-amber-600 text-xs font-semibold mt-1">Our agent will call you shortly.</p>
                    </div>
                    <button
                      onClick={() => setIsFormSubmitted(false)}
                      className="w-full py-2 bg-slate-950 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold transition-colors"
                    >
                      Book Another Tour
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Call Agent Directly Button */}
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                <p className="text-[10px] text-center text-slate-400 font-semibold uppercase tracking-wider">Or contact our hotline</p>
                <a
                  href="tel:+2348031234567"
                  className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl border-2 border-slate-950 text-slate-950 font-bold text-xs hover:bg-slate-950 hover:text-white transition-all shadow-sm"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>Call Agent Direct</span>
                </a>
              </div>
            </div>

            {/* Mortgage Calculator */}
            <MortgageCalculator propertyPrice={price} />

          </div>
        </div>

        {/* Similar properties section */}
        {similarProperties.length > 0 && (
          <section className="mt-20 pt-10 border-t border-slate-200">
            <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight mb-8">
              Similar properties you might like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {similarProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </section>
        )}

      </div>

      {/* Lightbox Slider Fullscreen Overlay */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 bg-slate-950/98 z-50 flex items-center justify-center p-4 select-none"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-white bg-slate-900/60 p-2 rounded-full border border-slate-800 transition-colors"
              aria-label="Close slider"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Previous Button */}
            <button
              onClick={prevLightboxImage}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white bg-slate-900/60 p-2.5 rounded-full border border-slate-800 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Active Image */}
            <motion.div
              key={lightboxIdx}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="max-w-5xl max-h-[80vh] overflow-hidden rounded-lg flex items-center justify-center bg-slate-950"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[lightboxIdx]}
                alt={`Lightbox image ${lightboxIdx + 1}`}
                className="max-w-full max-h-[80vh] object-contain rounded"
              />
            </motion.div>

            {/* Next Button */}
            <button
              onClick={nextLightboxImage}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white bg-slate-900/60 p-2.5 rounded-full border border-slate-800 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Slider Counter HUD */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/60 backdrop-blur-sm border border-slate-800 text-white font-semibold text-xs py-1.5 px-4 rounded-full">
              {lightboxIdx + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
