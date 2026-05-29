import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Sliders, MapPin, X, ArrowUpDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import propertiesData from '../data/properties.json';
import PropertyCard from '../components/PropertyCard';

export default function Listings() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States
  const [keywordInput, setKeywordInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All'); // 'All', 'For Rent', 'For Sale'
  const [typeFilter, setTypeFilter] = useState(''); // '', 'Apartment', 'Duplex', 'Bungalow', 'Commercial'
  const [locationFilter, setLocationFilter] = useState(''); // '', 'Lekki', 'Ikoyi', 'Ikeja', 'Victoria Island', 'Ajah', 'Surulere'
  const [maxPrice, setMaxPrice] = useState(500000000);
  const [sortBy, setSortBy] = useState('newest'); // 'newest', 'price-asc', 'price-desc'
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Load URL parameters on mount
  useEffect(() => {
    const loc = searchParams.get('location');
    const typ = searchParams.get('type');
    const maxP = searchParams.get('maxPrice');
    const stat = searchParams.get('status');

    if (loc) {
      // Set either search query or location dropdown
      const matchedLoc = ['Lekki', 'Ikoyi', 'Ikeja', 'Victoria Island', 'Ajah', 'Surulere'].find(
        (l) => l.toLowerCase() === loc.toLowerCase()
      );
      if (matchedLoc) setLocationFilter(matchedLoc);
      else {
        setKeywordInput(loc);
        setSearchQuery(loc);
      }
    }
    if (typ) setTypeFilter(typ);
    if (maxP) setMaxPrice(Number(maxP));
    if (stat) setStatusFilter(stat);
  }, [searchParams]);

  // Adjust price slider max limit based on status
  const maxSliderLimit = useMemo(() => {
    if (statusFilter === 'For Rent') return 15000000; // 15 Million
    return 500000000; // 500 Million
  }, [statusFilter]);

  // Reset maxPrice if it exceeds the new slider limit
  useEffect(() => {
    if (maxPrice > maxSliderLimit) {
      setMaxPrice(maxSliderLimit);
    }
  }, [statusFilter, maxSliderLimit, maxPrice]);

  // Debounced search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchQuery(keywordInput);
    }, 300);

    return () => clearTimeout(handler);
  }, [keywordInput]);

  // Handle Clear Filters
  const handleClearFilters = () => {
    setKeywordInput('');
    setSearchQuery('');
    setStatusFilter('All');
    setTypeFilter('');
    setLocationFilter('');
    setMaxPrice(500000000);
    setSortBy('newest');
    setSearchParams({});
  };

  // Advanced Property Filter Logic
  const filteredProperties = useMemo(() => {
    return propertiesData
      .filter((prop) => {
        // 1. Status Filter
        if (statusFilter !== 'All' && prop.status !== statusFilter) return false;

        // 2. Type Filter
        if (typeFilter && prop.type !== typeFilter) return false;

        // 3. Location Filter
        if (locationFilter && !prop.location.toLowerCase().includes(locationFilter.toLowerCase())) return false;

        // 4. Price Filter
        if (prop.price > maxPrice) return false;

        // 5. Keyword search parsing (e.g., "Lekki 3 bedroom")
        if (searchQuery.trim()) {
          const keywords = searchQuery.toLowerCase().split(/\s+/).filter(Boolean);
          
          return keywords.every((kw) => {
            // Parse bed count keywords like "3 bedroom", "3 beds", "3b"
            const bedMatch = kw.match(/^(\d+)(?:beds?|bedrooms?|b)?$/);
            if (bedMatch) {
              const bedCount = parseInt(bedMatch[1], 10);
              return prop.beds === bedCount;
            }
            
            // Default keyword matching
            return (
              prop.title.toLowerCase().includes(kw) ||
              prop.location.toLowerCase().includes(kw) ||
              prop.type.toLowerCase().includes(kw) ||
              prop.features.some((f) => f.toLowerCase().includes(kw))
            );
          });
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        // Default newest: shows new listings or higher ID
        if (a.isNew && !b.isNew) return -1;
        if (!a.isNew && b.isNew) return 1;
        return b.id.localeCompare(a.id);
      });
  }, [searchQuery, statusFilter, typeFilter, locationFilter, maxPrice, sortBy]);

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">Lagos Real Estate Listings</h1>
          <p className="text-slate-500 text-sm mt-1 font-light">Find verify-ready homes and corporate structures in key regions.</p>
        </div>

        {/* Top bar with Search & Sort controls */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          {/* Keyword Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by keywords (e.g. Lekki 3 bedroom)..."
              value={keywordInput}
              onChange={(e) => setKeywordInput(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:outline-none transition-colors"
            />
            {keywordInput && (
              <button
                onClick={() => setKeywordInput('')}
                className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Sort Select */}
            <div className="flex items-center space-x-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-slate-700 text-sm w-full md:w-auto">
              <ArrowUpDown className="w-4 h-4 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-0 py-1 pr-8 pl-1 focus:outline-none focus:ring-0 text-sm font-semibold cursor-pointer text-slate-800"
              >
                <option value="newest">Sort: Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="md:hidden flex items-center justify-center space-x-2 bg-slate-950 text-white py-2.5 px-4 rounded-xl text-sm font-semibold hover:bg-slate-900 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          {/* Filters Sidebar (Desktop) */}
          <aside className="hidden md:block w-72 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm shrink-0 sticky top-24">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
                <Sliders className="w-4.5 h-4.5 text-amber-500" /> Filter Options
              </h3>
              <button
                onClick={handleClearFilters}
                className="text-xs text-amber-500 hover:text-amber-600 font-semibold transition-colors"
              >
                Clear All
              </button>
            </div>

            {/* Rent vs Sale Tab Toggles */}
            <div className="mb-6">
              <label className="block text-xs uppercase font-bold text-slate-400 mb-2.5">Listing Status</label>
              <div className="grid grid-cols-3 gap-1 bg-slate-50 border border-slate-150 p-1 rounded-xl">
                {['All', 'For Rent', 'For Sale'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                      statusFilter === status
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/40'
                    }`}
                  >
                    {status.replace('For ', '')}
                  </button>
                ))}
              </div>
            </div>

            {/* Property Types */}
            <div className="mb-6">
              <label className="block text-xs uppercase font-bold text-slate-400 mb-2">Property Type</label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setTypeFilter('')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                    typeFilter === ''
                      ? 'bg-amber-500/10 border-amber-500/40 text-amber-600 font-semibold'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  All Types
                </button>
                {['Apartment', 'Duplex', 'Bungalow', 'Commercial'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setTypeFilter(type)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                      typeFilter === type
                        ? 'bg-amber-500/10 border-amber-500/40 text-amber-600 font-semibold'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-600'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Locations */}
            <div className="mb-6">
              <label className="block text-xs uppercase font-bold text-slate-400 mb-2">Location Area</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <select
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-9 pr-4 text-xs font-semibold focus:outline-none text-slate-700 cursor-pointer"
                >
                  <option value="">All Locations</option>
                  <option value="Lekki">Lekki</option>
                  <option value="Ikoyi">Ikoyi</option>
                  <option value="Victoria Island">Victoria Island</option>
                  <option value="Ikeja">Ikeja GRA</option>
                  <option value="Ajah">Ajah</option>
                  <option value="Surulere">Surulere</option>
                </select>
              </div>
            </div>

            {/* Price Slider */}
            <div className="mb-2">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs uppercase font-bold text-slate-400">Max Budget</label>
                <span className="text-xs font-bold text-slate-900">
                  {maxPrice.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })}
                </span>
              </div>
              <input
                type="range"
                min={statusFilter === 'For Rent' ? 1000000 : 50000000}
                max={maxSliderLimit}
                step={statusFilter === 'For Rent' ? 50000 : 5000000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-semibold">
                <span>{(statusFilter === 'For Rent' ? 1000000 : 50000000).toLocaleString('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })}</span>
                <span>{maxSliderLimit.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })}</span>
              </div>
            </div>
          </aside>

          {/* Properties Grid Area */}
          <main className="flex-1 w-full">
            {/* Quick Summary Bar */}
            <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-6">
              <p>Found {filteredProperties.length} active listings</p>
              {searchQuery && (
                <p className="flex items-center text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded">
                  <Sparkles className="w-3 h-3 mr-1" /> Filtering: "{searchQuery}"
                </p>
              )}
            </div>

            {/* Responsive Grid */}
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredProperties.length > 0 ? (
                  filteredProperties.map((property) => (
                    <motion.div
                      key={property.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.25 }}
                    >
                      <PropertyCard property={property} />
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="col-span-full py-16 text-center bg-white border border-slate-100 rounded-2xl shadow-sm px-4"
                  >
                    <Sliders className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-base font-bold text-slate-900">No properties match your filters</h3>
                    <p className="text-slate-400 text-sm mt-1 max-w-sm mx-auto font-light">
                      Try broadening your search keyword, adjusting the price budget, or changing the location area.
                    </p>
                    <button
                      onClick={handleClearFilters}
                      className="mt-5 inline-flex items-center space-x-2 bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 font-bold px-4 py-2 rounded-lg text-xs transition-colors"
                    >
                      Clear All Filters
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </main>
        </div>
      </div>

      {/* Mobile Filters Drawer Panel */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-black z-50 md:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 right-0 w-80 bg-white z-50 p-6 flex flex-col justify-between shadow-2xl md:hidden overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900 flex items-center gap-1.5 text-sm">
                    <SlidersHorizontal className="w-4 h-4 text-amber-500" /> Filter Options
                  </h3>
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="p-1 rounded-full text-slate-400 hover:text-slate-900"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Status Toggle */}
                <div className="mb-6">
                  <label className="block text-xs uppercase font-bold text-slate-400 mb-2">Listing Status</label>
                  <div className="grid grid-cols-3 gap-1 bg-slate-50 p-1 border rounded-lg">
                    {['All', 'For Rent', 'For Sale'].map((status) => (
                      <button
                        key={status}
                        onClick={() => setStatusFilter(status)}
                        className={`py-1 text-xs font-bold rounded transition-all ${
                          statusFilter === status ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600'
                        }`}
                      >
                        {status.replace('For ', '')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Property Type toggles */}
                <div className="mb-6">
                  <label className="block text-xs uppercase font-bold text-slate-400 mb-2">Property Type</label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setTypeFilter('')}
                      className={`px-2.5 py-1 text-xs rounded border ${
                        typeFilter === '' ? 'bg-amber-500/10 border-amber-500 text-amber-600 font-semibold' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      All Types
                    </button>
                    {['Apartment', 'Duplex', 'Bungalow', 'Commercial'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setTypeFilter(type)}
                        className={`px-2.5 py-1 text-xs rounded border ${
                          typeFilter === type ? 'bg-amber-500/10 border-amber-500 text-amber-600 font-semibold' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location dropdown */}
                <div className="mb-6">
                  <label className="block text-xs uppercase font-bold text-slate-400 mb-2">Location Area</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <select
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-9 pr-4 text-xs font-semibold focus:outline-none text-slate-700"
                    >
                      <option value="">All Locations</option>
                      <option value="Lekki">Lekki</option>
                      <option value="Ikoyi">Ikoyi</option>
                      <option value="Victoria Island">Victoria Island</option>
                      <option value="Ikeja">Ikeja GRA</option>
                      <option value="Ajah">Ajah</option>
                      <option value="Surulere">Surulere</option>
                    </select>
                  </div>
                </div>

                {/* Price slider */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs uppercase font-bold text-slate-400">Max Budget</label>
                    <span className="text-xs font-bold text-slate-900">
                      {maxPrice.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={statusFilter === 'For Rent' ? 1000000 : 50000000}
                    max={maxSliderLimit}
                    step={statusFilter === 'For Rent' ? 50000 : 5000000}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded appearance-none cursor-pointer accent-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-6 border-t border-slate-100">
                <button
                  onClick={handleClearFilters}
                  className="w-full py-2.5 rounded-lg border border-slate-200 text-xs font-bold hover:bg-slate-50 transition-colors text-slate-700"
                >
                  Clear All Filters
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full py-2.5 rounded-lg bg-slate-950 text-white text-xs font-bold hover:bg-slate-900 transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
