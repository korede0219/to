import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Building2, Phone, Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const { favorites } = useFavorites();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger immediately to check current state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/50 py-3 shadow-lg'
          : isHomePage
          ? 'bg-transparent py-5'
          : 'bg-slate-950 py-4 border-b border-slate-800/30'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-tr from-amber-500 to-amber-300 p-2 rounded-lg text-slate-950 shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <Building2 className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              EKO<span className="text-amber-500">HAVEN</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-amber-500 ${
                  isActive ? 'text-amber-500' : 'text-slate-300'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/listings"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-amber-500 ${
                  isActive ? 'text-amber-500' : 'text-slate-300'
                }`
              }
            >
              Properties
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-amber-500 ${
                  isActive ? 'text-amber-500' : 'text-slate-300'
                }`
              }
            >
              About Agent
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-amber-500 flex items-center gap-1.5 ${
                  isActive ? 'text-amber-500' : 'text-slate-300'
                }`
              }
            >
              <Heart className="h-4 w-4" />
              Saved
              {favorites.length > 0 && (
                <span className="bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full leading-none">
                  {favorites.length}
                </span>
              )}
            </NavLink>
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/favorites"
              className="relative p-2 text-slate-300 hover:text-rose-400 transition-colors"
              aria-label="Saved properties"
            >
              <Heart className={`h-5 w-5 ${favorites.length > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              {favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center leading-none">
                  {favorites.length}
                </span>
              )}
            </Link>
            <a
              href="tel:+23480000000"
              className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-600 text-slate-950 px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-md shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-95"
            >
              <Phone className="h-4 w-4" />
              <span>Call Agency</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-300 hover:text-white focus:outline-none p-2 rounded-md hover:bg-slate-800/35 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (with slide-down animation) */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-slate-950 border-b border-slate-800 ${
          isMobileMenuOpen ? 'max-h-72 opacity-100 py-4' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 space-y-3 pb-3">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `block px-3 py-2 rounded-md text-base font-medium ${
                isActive
                  ? 'text-amber-500 bg-slate-900'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/50'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/listings"
            className={({ isActive }) =>
              `block px-3 py-2 rounded-md text-base font-medium ${
                isActive
                  ? 'text-amber-500 bg-slate-900'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/50'
              }`
            }
          >
            Properties
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `block px-3 py-2 rounded-md text-base font-medium ${
                isActive
                  ? 'text-amber-500 bg-slate-900'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/50'
              }`
            }
          >
            About Agent
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `flex items-center justify-between px-3 py-2 rounded-md text-base font-medium ${
                isActive
                  ? 'text-amber-500 bg-slate-900'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/50'
              }`
            }
          >
            <span className="flex items-center gap-2">
              <Heart className="h-4 w-4" /> Saved Properties
            </span>
            {favorites.length > 0 && (
              <span className="bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {favorites.length}
              </span>
            )}
          </NavLink>
          <div className="pt-2 border-t border-slate-800">
            <a
              href="tel:+23480000000"
              className="flex items-center justify-center space-x-2 bg-amber-500 hover:bg-amber-600 text-slate-950 w-full py-2.5 rounded-full text-base font-semibold transition-all"
            >
              <Phone className="h-4 w-4" />
              <span>Call Agency</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
