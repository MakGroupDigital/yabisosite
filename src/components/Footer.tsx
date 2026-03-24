import { Link } from 'react-router-dom';
import { ArrowRight, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { CATEGORIES, NAV_LINKS } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-yabiso-blue text-white pt-32 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg">
                <img src="/logo-source.png" alt="Ya Biso RDC" className="w-full h-full object-contain" />
              </div>
              <span className="text-2xl font-display font-black tracking-tighter">Ya Biso <span className="text-yabiso-orange">RDC</span></span>
            </Link>
            <p className="text-white/50 leading-relaxed mb-10 text-lg max-w-sm">
              La première super-app congolaise dédiée à l'exploration, aux services et aux transactions locales.
            </p>
            <div className="flex gap-5">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-yabiso-orange hover:border-yabiso-orange transition-all duration-300">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-yabiso-orange mb-8">Services</h4>
            <ul className="space-y-5">
              {CATEGORIES.slice(0, 5).map(cat => (
                <li key={cat.id}>
                  <Link to="/explorer" className="text-white/50 hover:text-white font-bold transition-colors">{cat.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-yabiso-orange mb-8">Compagnie</h4>
            <ul className="space-y-5">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <Link to={link.href} className="text-white/50 hover:text-white font-bold transition-colors">{link.label}</Link>
                </li>
              ))}
              <li><Link to="/about" className="text-white/50 hover:text-white font-bold transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-yabiso-orange mb-8">Newsletter</h4>
            <p className="text-white/50 mb-8 font-medium">Restez informé des dernières nouveautés et offres exclusives.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="votre@email.com" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-sm focus:outline-none focus:ring-2 focus:ring-yabiso-orange transition-all group-hover:bg-white/10"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-yabiso-orange px-6 rounded-xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-bold uppercase tracking-widest text-white/30">
          <p>© 2026 Ya Biso RDC. Fait avec ❤️ pour le Congo.</p>
          <div className="flex gap-10">
            <Link to="/about" className="hover:text-white transition-colors">Légal</Link>
            <Link to="/about" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/about" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
