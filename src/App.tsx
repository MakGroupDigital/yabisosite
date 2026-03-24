import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';
import Home from './pages/Home';
import Explorer from './pages/Explorer';
import Services from './pages/Services';
import Partenaires from './pages/Partenaires';
import About from './pages/About';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  useEffect(() => {
    // Vérifier si c'est le premier chargement
    const hasVisited = sessionStorage.getItem('hasVisited');
    if (hasVisited) {
      setShowSplash(false);
      setIsFirstLoad(false);
    } else {
      sessionStorage.setItem('hasVisited', 'true');
    }
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  return (
    <HelmetProvider>
      <Router>
        <AnimatePresence mode="wait">
          {showSplash && isFirstLoad && (
            <SplashScreen onComplete={handleSplashComplete} />
          )}
        </AnimatePresence>
        
        {!showSplash && (
          <div className="min-h-screen flex flex-col">
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explorer" element={<Explorer />} />
              <Route path="/services" element={<Services />} />
              <Route path="/partenaires" element={<Partenaires />} />
              <Route path="/about" element={<About />} />
            </Routes>
            <Footer />
          </div>
        )}
      </Router>
    </HelmetProvider>
  );
}
