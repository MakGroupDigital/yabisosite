import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled || !isHome ? 'bg-white/80 backdrop-blur-xl shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform duration-300">
            <img src="/logo-source.png" alt="Ya Biso RDC" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col -space-y-1">
            <span className={`text-2xl font-display font-black tracking-tighter ${scrolled || !isHome ? 'text-yabiso-blue' : 'text-white'}`}>
              Ya Biso <span className="text-yabiso-orange">RDC</span>
            </span>
            <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${scrolled || !isHome ? 'text-yabiso-blue/40' : 'text-white/40'}`}>
              Super-App Congolaise
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link 
              key={link.label} 
              to={link.href} 
              className={`text-sm font-bold tracking-wide uppercase transition-all hover:text-yabiso-orange ${
                scrolled || !isHome ? 'text-yabiso-blue/70' : 'text-white/70'
              } ${location.pathname === link.href ? 'text-yabiso-orange' : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <div className="h-6 w-[1px] bg-gray-200 mx-2"></div>
          <button className={`font-bold text-sm transition-colors ${scrolled || !isHome ? 'text-yabiso-blue hover:text-yabiso-orange' : 'text-white hover:text-yabiso-orange'}`}>
            Connexion
          </button>
          <button className="btn-primary py-3 px-8 text-sm shadow-xl shadow-orange-500/20">
            Rejoindre
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-yabiso-blue" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link 
                  key={link.label} 
                  to={link.href} 
                  className={`text-lg font-medium py-2 border-b border-gray-50 ${
                    location.pathname === link.href ? 'text-yabiso-orange' : 'text-yabiso-blue'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-3 mt-4">
                <button className="btn-secondary w-full">Connexion</button>
                <button className="btn-primary w-full">Rejoindre Ya Biso</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
