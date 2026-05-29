import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AiHelper from './components/AiHelper';
import { FavoritesProvider } from './context/FavoritesContext';

// Pages
import Home from './pages/Home';
import Listings from './pages/Listings';
import PropertyDetail from './pages/PropertyDetail';
import About from './pages/About';
import Favorites from './pages/Favorites';

// Scroll Restoration Utility
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return null;
}

function AppContent() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 select-none">
      <ScrollToTop />
      
      {/* Persistent Navigation Header */}
      <Header />

      {/* Main Pages Content wrapper */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/listings/:id" element={<PropertyDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/favorites" element={<Favorites />} />
          
          {/* Fallback route */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Persistent Footer */}
      <Footer />

      {/* Floating AI decide helper */}
      <AiHelper />
    </div>
  );
}

export default function App() {
  return (
    <FavoritesProvider>
      <Router>
        <AppContent />
      </Router>
    </FavoritesProvider>
  );
}
