import { Link } from 'react-router-dom';
import { BedDouble, Bath, Square, MapPin, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useFavorites } from '../context/FavoritesContext';

export default function PropertyCard({ property }) {
  const { id, title, price, location, type, beds, baths, size, images, status, isNew, isHot } = property;
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(id);

  // Format price to currency
  const formattedPrice = price.toLocaleString('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
    >
      {/* Property Image Panel */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 shrink-0">
        <img
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Overlay Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
        
        {/* Badges container */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
          {/* Status Badge (Rent / Sale) */}
          <span className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide text-white shadow-sm ${
            status === 'For Sale' ? 'bg-slate-900/90 backdrop-blur-sm' : 'bg-indigo-600/90 backdrop-blur-sm'
          }`}>
            {status}
          </span>
          {/* New Listing Badge */}
          {isNew && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-amber-500 text-slate-950 shadow-sm font-semibold">
              New Listing
            </span>
          )}
          {/* Hot Deal Badge */}
          {isHot && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-rose-600 text-white shadow-sm">
              Hot Deal
            </span>
          )}
        </div>

        {/* Property Type Floating Badge */}
        <div className="absolute bottom-4 right-4 z-10">
          <span className="px-2.5 py-0.5 rounded bg-white/95 text-slate-950 text-xs font-bold uppercase tracking-wider shadow-sm">
            {type}
          </span>
        </div>

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => { e.preventDefault(); toggleFavorite(id); }}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-md hover:scale-110 active:scale-95 transition-transform"
          aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              favorited ? 'fill-rose-500 text-rose-500' : 'text-slate-400 hover:text-rose-400'
            }`}
          />
        </button>
      </div>

      {/* Property Details Panel */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Price & Title */}
        <div className="mb-2">
          <div className="text-xl font-extrabold text-slate-900">
            {formattedPrice}
            {status === 'For Rent' && <span className="text-sm font-medium text-slate-500"> / year</span>}
          </div>
        </div>

        <h3 className="text-base font-bold text-slate-900 line-clamp-1 group-hover:text-amber-500 transition-colors mb-3">
          {title}
        </h3>

        {/* Location */}
        <div className="flex items-center text-slate-500 text-sm mb-4">
          <MapPin className="h-4 w-4 text-amber-500 shrink-0 mr-1.5" />
          <span className="truncate">{location}</span>
        </div>

        {/* Specs Bar (Beds, Baths, Size) */}
        <div className="grid grid-cols-3 gap-2 py-3 px-2 bg-slate-50 rounded-xl border border-slate-100 text-slate-600 text-xs font-medium mb-5 mt-auto">
          {beds > 0 ? (
            <div className="flex flex-col items-center justify-center space-y-1">
              <div className="flex items-center space-x-1">
                <BedDouble className="h-4 w-4 text-slate-400" />
                <span className="text-slate-800 font-bold">{beds}</span>
              </div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Beds</span>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-1">
              <div className="flex items-center space-x-1">
                <Square className="h-4 w-4 text-slate-400" />
                <span className="text-slate-800 font-bold">HQ</span>
              </div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Office</span>
            </div>
          )}
          <div className="flex flex-col items-center justify-center space-y-1 border-x border-slate-200">
            <div className="flex items-center space-x-1">
              <Bath className="h-4 w-4 text-slate-400" />
              <span className="text-slate-800 font-bold">{baths}</span>
            </div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">Baths</span>
          </div>
          <div className="flex flex-col items-center justify-center space-y-1">
            <div className="flex items-center space-x-1">
              <Square className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-slate-800 font-bold">{size}</span>
            </div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">Sqm</span>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          to={`/listings/${id}`}
          className="w-full text-center py-2.5 rounded-lg bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 font-bold text-sm transition-all duration-300 shadow-sm active:scale-[0.98]"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}
