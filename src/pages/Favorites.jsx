import { Link } from 'react-router-dom';
import { Heart, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import propertiesData from '../data/properties.json';
import PropertyCard from '../components/PropertyCard';
import { useFavorites } from '../context/FavoritesContext';

export default function Favorites() {
  const { favorites } = useFavorites();
  
  const savedProperties = propertiesData.filter((prop) => favorites.includes(prop.id));

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight flex items-center gap-3">
              <Heart className="h-8 w-8 text-rose-500 fill-rose-500" /> Saved Properties
            </h1>
            <p className="text-slate-500 text-sm mt-1 font-light">Your curated list of premium Lagos homes.</p>
          </div>
          <div className="hidden sm:block text-slate-400 text-sm font-semibold">
            {savedProperties.length} {savedProperties.length === 1 ? 'Property' : 'Properties'} Saved
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {savedProperties.length > 0 ? (
              savedProperties.map((property) => (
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
                className="col-span-full py-20 text-center bg-white border border-slate-100 rounded-2xl shadow-sm px-4"
              >
                <div className="bg-rose-50 p-4 rounded-full inline-block mb-4">
                  <Heart className="w-12 h-12 text-rose-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">No saved properties yet</h3>
                <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto font-light leading-relaxed">
                  Browse our listings and click the heart icon on any property to save it here for quick access later.
                </p>
                <Link
                  to="/listings"
                  className="mt-6 inline-flex items-center space-x-2 bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition-colors shadow-md active:scale-95"
                >
                  <Search className="h-4.5 w-4.5 shrink-0" />
                  <span>Browse Listings</span>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
