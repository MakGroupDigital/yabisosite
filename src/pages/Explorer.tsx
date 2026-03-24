import { motion } from 'motion/react';
import { ArrowRight, Search, MapPin, Filter } from 'lucide-react';
import { CATEGORIES } from '../constants';
import SEO from '../components/SEO';

export default function Explorer() {
  return (
    <>
      <SEO 
        title="Explorer les Services en RDC | Ya Biso - Restaurants, Hôtels, Transport"
        description="Découvrez et réservez les meilleurs restaurants, hôtels, services de transport et attractions touristiques à Kinshasa, Lubumbashi, Goma et partout en RDC."
        keywords="explorer RDC, restaurants Kinshasa, hôtels Lubumbashi, taxi Goma, tourisme Congo, services RDC"
        canonical="https://yabiso-rdc.com/explorer"
      />
      <main className="flex-grow pt-32">
      <section className="py-20 bg-gradient-to-br from-yabiso-blue to-yabiso-blue/90 text-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-6xl font-black mb-6 tracking-tighter text-white">
              Explorez la <span className="text-yabiso-orange">RDC</span>
            </h1>
            <p className="text-xl text-white/70 mb-12">
              Découvrez tous les services disponibles dans votre région
            </p>

            <div className="flex flex-col md:flex-row gap-4 p-3 bg-white/10 backdrop-blur-2xl rounded-[2rem] border border-white/20">
              <div className="flex-grow relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40" size={24} />
                <input 
                  type="text" 
                  placeholder="Rechercher un service, un lieu..." 
                  className="w-full pl-16 pr-6 py-4 rounded-xl bg-transparent text-white placeholder:text-white/30 focus:outline-none"
                />
              </div>
              <div className="relative">
                <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40" size={24} />
                <select className="pl-16 pr-12 py-4 rounded-xl bg-white/10 text-white border border-white/20 focus:outline-none appearance-none cursor-pointer">
                  <option>Kinshasa</option>
                  <option>Lubumbashi</option>
                  <option>Goma</option>
                  <option>Bukavu</option>
                </select>
              </div>
              <button className="btn-primary px-8 py-4 flex items-center gap-2">
                <Filter size={20} />
                Filtrer
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-4xl font-black mb-4">Toutes les catégories</h2>
            <p className="text-yabiso-gray text-lg">Choisissez parmi nos différents univers de services</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className={`${cat.color} rounded-[2rem] p-8 cursor-pointer group hover:shadow-2xl transition-all border-2 border-transparent hover:border-white/50`}
              >
                <div className="w-16 h-16 rounded-2xl bg-white/40 backdrop-blur-md flex items-center justify-center text-yabiso-blue mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all">
                  <cat.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-black mb-3">{cat.label}</h3>
                <p className="text-sm opacity-70 mb-6">
                  Découvrez les meilleurs {cat.label.toLowerCase()} de votre région
                </p>
                <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                  Voir plus <ArrowRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-yabiso-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4">Populaires près de vous</h2>
            <p className="text-yabiso-gray text-lg">Les établissements les mieux notés dans votre ville</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Restaurant Chez Ntemba", category: "Restaurant", rating: 4.8, image: "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?q=80&w=600&auto=format&fit=crop" },
              { name: "Hôtel Memling", category: "Hébergement", rating: 4.9, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=600&auto=format&fit=crop" },
              { name: "Taxi Ya Biso", category: "Mobilité", rating: 4.7, image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=600&auto=format&fit=crop" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold">
                    ⭐ {item.rating}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest font-bold text-yabiso-orange mb-2">{item.category}</p>
                  <h3 className="text-xl font-black text-yabiso-blue mb-4">{item.name}</h3>
                  <button className="text-sm font-bold text-yabiso-blue hover:text-yabiso-orange transition-colors flex items-center gap-2">
                    Voir les détails <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
