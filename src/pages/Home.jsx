import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, MapPin, DollarSign, Building, ArrowRight, ShieldCheck, Award, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import propertiesData from '../data/properties.json';
import PropertyCard from '../components/PropertyCard';

export default function Home() {
  const navigate = useNavigate();
  
  // Search state
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Handle Search Submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (location) queryParams.set('location', location);
    if (propertyType) queryParams.set('type', propertyType);
    if (minPrice) queryParams.set('minPrice', minPrice);
    if (maxPrice) queryParams.set('maxPrice', maxPrice);
    
    navigate(`/listings?${queryParams.toString()}`);
  };

  // Get first 6 featured/hot properties
  const featuredProperties = propertiesData
    .sort((a, b) => (b.isHot ? 1 : 0) - (a.isHot ? 1 : 0))
    .slice(0, 6);

  // Sample Testimonials
  const testimonials = [
    {
      name: "Chinedu Okafor",
      role: "Tech Executive",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      quote: "Eko Haven made our relocation to Lekki incredibly seamless. They found us a beautiful duplex that checked all our boxes. Highly professional agency!"
    },
    {
      name: "Tunde & Funmi Adebayo",
      role: "Business Owners",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
      quote: "Working with them was the best financial decision we made. The transparency throughout the sales process in Banana Island was exemplary. Highly recommended!"
    },
    {
      name: "Sarah Alabi",
      role: "Creative Director",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
      quote: "Their virtual walkthroughs and AI tool helped me narrow down houses before I flew into Lagos. Exceptional customer service!"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-slate-950 pt-24 pb-16 overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
            alt="Lagos House Hero"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white mt-8 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-amber-500/10 border border-amber-500/35 rounded-full text-amber-400 text-xs font-semibold uppercase tracking-wider mb-6"
          >
            <Award className="h-4 w-4" />
            <span>Lagos' Leading Luxury Agency</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl leading-[1.1] mb-6 text-white"
          >
            Find Your Dream Home <br className="hidden sm:inline" />
            in <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-300">Lagos</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl font-light mb-10 leading-relaxed"
          >
            Exclusive duplexes, serviced apartments, and premium office spaces across Lekki, Ikoyi, Victoria Island, and Ikeja GRA.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-8"
          >
            <Link
              to="/listings"
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-8 py-3.5 rounded-full text-base transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-amber-500/20 hover:scale-[1.03] active:scale-95"
            >
              <span>Browse Lagos Properties</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>

          {/* Inline Glassmorphic Search Bar */}
          <motion.form
            onSubmit={handleSearchSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full max-w-4xl bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-4 sm:p-6 rounded-2xl sm:rounded-full shadow-2xl flex flex-col sm:flex-row items-center gap-4 sm:gap-2 mt-4"
          >
            {/* Location Input */}
            <div className="flex-1 w-full flex items-center space-x-3 px-3 border-b sm:border-b-0 sm:border-r border-slate-800 pb-3 sm:pb-0">
              <MapPin className="h-5 w-5 text-amber-500 shrink-0" />
              <div className="text-left w-full">
                <label htmlFor="hero-location" className="block text-[10px] uppercase font-bold text-slate-400">Location</label>
                <input
                  id="hero-location"
                  type="text"
                  placeholder="e.g. Lekki, Ikoyi, Ikeja"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent border-0 p-0 text-sm text-white focus:outline-none focus:ring-0 placeholder:text-slate-500"
                />
              </div>
            </div>

            {/* Type Input */}
            <div className="flex-1 w-full flex items-center space-x-3 px-3 border-b sm:border-b-0 sm:border-r border-slate-800 pb-3 sm:pb-0">
              <Building className="h-5 w-5 text-amber-500 shrink-0" />
              <div className="text-left w-full">
                <label htmlFor="hero-type" className="block text-[10px] uppercase font-bold text-slate-400">Property Type</label>
                <select
                  id="hero-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full bg-transparent border-0 p-0 text-sm text-white focus:outline-none focus:ring-0 font-medium cursor-pointer"
                  style={{ colorScheme: 'dark' }}
                >
                  <option value="" className="bg-slate-950 text-slate-400">All Types</option>
                  <option value="Apartment" className="bg-slate-950 text-white">Apartment</option>
                  <option value="Duplex" className="bg-slate-950 text-white">Duplex</option>
                  <option value="Bungalow" className="bg-slate-950 text-white">Bungalow</option>
                  <option value="Commercial" className="bg-slate-950 text-white">Commercial</option>
                </select>
              </div>
            </div>

            {/* Price Input */}
            <div className="flex-1 w-full flex items-center space-x-3 px-3 pb-3 sm:pb-0">
              <DollarSign className="h-5 w-5 text-amber-500 shrink-0" />
              <div className="text-left w-full">
                <label htmlFor="hero-price" className="block text-[10px] uppercase font-bold text-slate-400">Max Budget (₦)</label>
                <input
                  id="hero-price"
                  type="number"
                  placeholder="e.g. 150000000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full bg-transparent border-0 p-0 text-sm text-white focus:outline-none focus:ring-0 placeholder:text-slate-500"
                />
              </div>
            </div>

            {/* Search Submit Button */}
            <button
              type="submit"
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-slate-950 p-4 rounded-xl sm:rounded-full flex items-center justify-center space-x-2 font-bold shadow-lg transition-transform active:scale-95 shrink-0"
              aria-label="Submit search"
            >
              <Search className="h-5 w-5" />
              <span className="sm:hidden font-bold">Search Listings</span>
            </button>
          </motion.form>
        </div>
      </section>

      {/* Stats Ticker Bar */}
      <section className="relative z-20 -mt-8 max-w-5xl mx-auto px-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xl py-6 px-8 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950">120+</p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wider mt-1">Homes Sold</p>
          </div>
          <div className="border-x border-slate-100">
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950">4.9</p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wider mt-1 flex items-center justify-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" /> Rating
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950">8+</p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wider mt-1">Years Active</p>
          </div>
        </div>
      </section>

      {/* Featured Properties Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">
              Featured properties in Lagos
            </h2>
            <p className="text-slate-500 text-base mt-2 max-w-xl font-light">
              Handpicked premium duplexes, apartments, and commercial spaces. Checked and verified by Eko Haven.
            </p>
          </div>
          <Link
            to="/listings"
            className="inline-flex items-center space-x-1.5 text-sm font-bold text-amber-500 hover:text-amber-600 transition-colors mt-4 md:mt-0 group"
          >
            <span>View All Listings</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* Why Choose Eko Haven */}
      <section className="bg-slate-950 text-white py-20 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-white">Why Eko Haven Properties?</h2>
            <p className="text-slate-400 font-light mt-3">We handle the heavy lifting of finding, validating, and acquiring luxury properties across the Lagos state.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col items-center text-center">
              <div className="bg-amber-500/10 p-3 rounded-2xl text-amber-500 mb-4">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">100% Verified Titles</h3>
              <p className="text-sm text-slate-400 leading-relaxed font-light">Every listing undergoes comprehensive legal documentation validation (C of O, Governor's consent) before uploading.</p>
            </div>
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col items-center text-center">
              <div className="bg-amber-500/10 p-3 rounded-2xl text-amber-500 mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Premium Agency Standard</h3>
              <p className="text-sm text-slate-400 leading-relaxed font-light">Dedicated real-estate advisors, virtual video walkthroughs, and bespoke design packages for high-net-worth clients.</p>
            </div>
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col items-center text-center">
              <div className="bg-amber-500/10 p-3 rounded-2xl text-amber-500 mb-4">
                <Search className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Neighborhood Intelligence</h3>
              <p className="text-sm text-slate-400 leading-relaxed font-light">Deep insight on traffic routing, flood elevation planning, security zoning, power stability, and school distributions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">What our clients say</h2>
          <p className="text-slate-500 font-light mt-3">We have assisted dozens of local families, businesses, and returning diaspora secure their real estate investments.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <div key={index} className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full">
              <div>
                {/* Rating stars */}
                <div className="flex items-center space-x-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current shrink-0" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm italic leading-relaxed mb-6">
                  "{test.quote}"
                </p>
              </div>
              
              <div className="flex items-center space-x-3 pt-4 border-t border-slate-100">
                <img src={test.avatar} alt={test.name} className="h-10 w-10 rounded-full object-cover shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{test.name}</h4>
                  <p className="text-xs text-slate-400 font-medium">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
