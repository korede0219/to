import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-amber-500 p-2 rounded-lg text-slate-950">
                <Building2 className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                EKO<span className="text-amber-500">HAVEN</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Redefining real estate in Lagos, Nigeria. Providing exclusive, high-end apartments, duplexes, bungalows, and commercial spaces suited to your exquisite taste.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-amber-500 hover:text-slate-950 transition-colors" aria-label="Facebook">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-amber-500 hover:text-slate-950 transition-colors" aria-label="Instagram">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-amber-500 hover:text-slate-950 transition-colors" aria-label="LinkedIn">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/listings" className="hover:text-amber-500 transition-colors">All Properties</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-500 transition-colors">Agent Profile</Link>
              </li>
              <li>
                <Link to="/listings?status=For Sale" className="hover:text-amber-500 transition-colors">Properties For Sale</Link>
              </li>
              <li>
                <Link to="/listings?status=For Rent" className="hover:text-amber-500 transition-colors">Properties For Rent</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Office</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <span>12B Admiralty Way, Lekki Phase 1, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-amber-500 shrink-0" />
                <a href="tel:+23480000000" className="hover:text-amber-500 transition-colors">+234 (0) 803 123 4567</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-500 shrink-0" />
                <a href="mailto:info@ekohaven.com" className="hover:text-amber-500 transition-colors">info@ekohaven.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Newsletter</h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Stay updated with premium new listings and real estate opportunities in Lagos.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                placeholder="Your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2.5 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-500"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bg-amber-500 text-slate-950 p-1.5 rounded-md hover:bg-amber-600 transition-colors"
                aria-label="Subscribe"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-amber-500 mt-2 font-medium animate-pulse">
                ✓ Thank you! You have successfully subscribed.
              </p>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 text-center md:flex md:justify-between md:items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Eko Haven Properties. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Made with excellence for Lagos Premium living.
          </p>
        </div>
      </div>
    </footer>
  );
}
