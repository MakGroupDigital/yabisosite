import { motion } from 'motion/react';
import { 
  Search, 
  ArrowRight, 
  Star, 
  CheckCircle2,
  Smartphone,
  Globe,
  ShieldCheck,
  Users
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES, CITIES } from '../constants';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <>
      <SEO 
        title="Ya Biso RDC - Super-App Congolaise | Restaurant, Hôtel, Transport & Plus"
        description="L'expérience digitale ultime pour explorer, réserver et commander en RDC. Restaurants, hôtels, taxis et plus dans une seule app. Paiement Mobile Money sécurisé."
        keywords="Ya Biso, RDC, Congo, Kinshasa, Lubumbashi, Goma, restaurant, hôtel, taxi, réservation, mobile money, CinetPay, super-app congolaise"
        canonical="https://yabiso-rdc.com/"
      />
      <main className="flex-grow pt-20 lg:pt-0">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden mesh-gradient">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.3 }}
            transition={{ duration: 2, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1578070181910-f1e514afdd08?q=80&w=1920&auto=format&fit=crop" 
            alt="Kinshasa Cityscape" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-yabiso-blue/80 via-transparent to-yabiso-blue/90"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 pt-20">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-6xl lg:text-[7rem] font-black text-white leading-[0.9] mb-8 tracking-tighter drop-shadow-2xl">
                  Vivez la RDC <br />
                  <span className="text-yabiso-orange text-glow">Intensément.</span>
                </h1>
                
                <p className="text-xl lg:text-2xl text-white/70 mb-12 leading-relaxed max-w-xl font-medium">
                  L'expérience digitale ultime pour explorer, réserver et commander en toute simplicité. Tout ce dont vous avez besoin, dans une seule app.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 p-3 bg-white/5 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 shadow-2xl max-w-2xl">
                  <div className="flex-grow relative">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40" size={24} />
                    <input 
                      type="text" 
                      placeholder="Que cherchez-vous ?" 
                      className="w-full pl-16 pr-6 py-5 rounded-2xl bg-transparent text-white placeholder:text-white/30 focus:outline-none text-lg font-medium"
                    />
                  </div>
                  <Link to="/explorer">
                    <button className="btn-primary px-12 py-5 text-lg flex items-center justify-center gap-3 shadow-2xl shadow-orange-500/40 hover:scale-105 active:scale-95 transition-all">
                      Explorer <ArrowRight size={24} />
                    </button>
                  </Link>
                </div>

                <div className="mt-16 flex flex-wrap items-center gap-10">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-4">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="w-12 h-12 rounded-full border-4 border-yabiso-blue bg-gray-200 overflow-hidden shadow-xl">
                          <img src={`https://i.pravatar.cc/150?u=yabiso${i}`} alt="User" referrerPolicy="no-referrer" />
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="text-white font-black text-xl">+50,000</p>
                      <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Utilisateurs Actifs</p>
                    </div>
                  </div>
                  
                  <div className="h-10 w-[1px] bg-white/10 hidden sm:block"></div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-yabiso-gold">
                      <Star size={24} fill="currentColor" />
                    </div>
                    <div>
                      <p className="text-white font-black text-xl">4.9/5</p>
                      <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Note App Store</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-5 relative hidden lg:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="relative z-10"
              >
                <div className="absolute -inset-20 bg-yabiso-orange/20 blur-[120px] rounded-full animate-pulse"></div>
                <div className="relative glass-panel p-4 rounded-[4rem] border-white/20 shadow-2xl animate-float">
                  <img 
                    src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740?q=80&w=800&auto=format&fit=crop" 
                    alt="App Interface" 
                    className="rounded-[3rem] shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                  
                  <motion.div 
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -right-12 top-1/4 glass-panel p-5 rounded-3xl shadow-2xl border-white/30"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-500/20">
                        <CheckCircle2 size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Réservation</p>
                        <p className="text-sm font-black text-gray-900">Hôtel Memling</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div 
                    animate={{ y: [0, 15, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -left-12 bottom-1/4 glass-panel p-5 rounded-3xl shadow-2xl border-white/30"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-yabiso-orange rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                        <Smartphone size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Paiement</p>
                        <p className="text-sm font-black text-gray-900">CinetPay Succès</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <div className="inline-block px-4 py-1 rounded-full bg-yabiso-orange/10 text-yabiso-orange font-bold text-xs uppercase tracking-widest mb-4">
                Nos Univers
              </div>
              <h2 className="text-5xl lg:text-6xl font-black mb-6 tracking-tighter">
                Explorez tout ce que la <br />
                <span className="text-yabiso-orange">RDC a de meilleur.</span>
              </h2>
              <p className="text-yabiso-gray text-xl leading-relaxed">
                Une interface intuitive pour accéder à tous les services essentiels de votre quotidien.
              </p>
            </div>
            <Link to="/explorer">
              <button className="btn-primary px-8 py-4">Voir tout</button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {CATEGORIES.slice(0, 4).map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`bento-card group ${cat.color} border-2 border-transparent hover:border-white/50 p-8`}
              >
                <div className="w-16 h-16 rounded-3xl bg-white/40 backdrop-blur-md flex items-center justify-center text-yabiso-blue shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 mb-6">
                  <cat.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-black mb-2 tracking-tight">{cat.label}</h3>
                <p className="text-sm font-medium opacity-70">
                  Découvrez les meilleurs {cat.label.toLowerCase()}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features / Services Preview */}
      <section className="py-24 bg-yabiso-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img src="https://images.unsplash.com/photo-1604147706283-d7119b5b822c?q=80&w=400&auto=format&fit=crop" alt="Food" className="rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
                  <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=400&auto=format&fit=crop" alt="Hotel" className="rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
                </div>
                <div className="space-y-4 pt-8">
                  <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=400&auto=format&fit=crop" alt="Event" className="rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
                  <img src="https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=400&auto=format&fit=crop" alt="Travel" className="rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-yabiso-orange font-bold uppercase tracking-widest text-sm">Pourquoi Ya Biso ?</span>
              <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-8 leading-tight">
                Plus qu'une application, <br />
                votre assistant au quotidien.
              </h2>
              
              <div className="space-y-8">
                {[
                  { title: "Tout-en-un", desc: "Commandez votre repas, réservez votre hôtel et trouvez un taxi sans changer d'app.", icon: Globe },
                  { title: "Paiements Sécurisés", desc: "Payez via Mobile Money (CinetPay) ou PayPal en toute confiance.", icon: ShieldCheck },
                  { title: "Local & Fier", desc: "Une plateforme pensée par des Congolais pour les réalités de la RDC.", icon: Star },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center text-yabiso-orange">
                      <item.icon size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-yabiso-blue mb-2">{item.title}</h4>
                      <p className="text-yabiso-gray leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/services">
                <button className="btn-primary mt-8">En savoir plus</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-24 bg-yabiso-blue text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl font-bold text-white mb-4">Présent dans toute la RDC</h2>
              <p className="text-white/70 text-lg">
                Nous couvrons les plus grandes villes et territoires pour vous offrir le meilleur service partout où vous allez.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            {CITIES.map((city, i) => (
              <motion.div 
                key={city}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="px-8 py-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm hover:bg-yabiso-orange transition-colors cursor-default"
              >
                <span className="text-xl font-bold">{city}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-yabiso-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-yabiso-orange font-black uppercase tracking-[0.3em] text-xs">Témoignages</span>
            <h2 className="text-5xl font-black mt-4 tracking-tighter">Ils utilisent Ya Biso.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah K.", role: "Voyageuse", text: "L'app m'a sauvé la vie lors de mon séjour à Goma. Tout est centralisé, c'est magique !", avatar: "1" },
              { name: "Jean-Paul M.", role: "Entrepreneur", text: "Enfin une solution locale qui rivalise avec les standards internationaux. Bravo à l'équipe.", avatar: "2" },
              { name: "Mireille T.", role: "Étudiante", text: "Je commande mes repas tous les jours. C'est rapide, fiable et les livreurs sont top.", avatar: "3" },
            ].map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-panel p-10 rounded-[3rem] relative"
              >
                <div className="flex gap-1 mb-6 text-yabiso-gold">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg text-gray-700 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={`https://i.pravatar.cc/150?u=testi${t.avatar}`} alt={t.name} className="w-14 h-14 rounded-2xl object-cover shadow-lg" referrerPolicy="no-referrer" />
                  <div>
                    <p className="font-black text-yabiso-blue">{t.name}</p>
                    <p className="text-xs font-bold text-yabiso-orange uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner CTA */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-yabiso-blue rounded-[4rem] p-10 lg:p-24 relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,51,102,0.3)]">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-yabiso-orange/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-yabiso-gold/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
              <div>
                <div className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-yabiso-gold font-bold text-xs uppercase tracking-widest mb-6">
                  Partenariat Business
                </div>
                <h2 className="text-5xl lg:text-6xl font-black text-white mb-8 tracking-tighter leading-[1.1]">
                  Propulsez votre <br />
                  <span className="text-yabiso-orange">établissement.</span>
                </h2>
                <p className="text-xl text-white/60 mb-10 leading-relaxed">
                  Rejoignez l'écosystème Ya Biso et connectez-vous à des milliers de clients potentiels chaque jour.
                </p>
                <div className="space-y-6 mb-12">
                  {[
                    "Visibilité Premium sur toute la plateforme",
                    "Outils de gestion de réservations avancés",
                    "Paiements sécurisés et rapports détaillés"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-4 text-white font-bold">
                      <div className="w-8 h-8 rounded-full bg-yabiso-orange/20 flex items-center justify-center text-yabiso-orange">
                        <CheckCircle2 size={18} />
                      </div>
                      {text}
                    </div>
                  ))}
                </div>
                <Link to="/partenaires">
                  <button className="btn-primary px-12 py-5 text-lg shadow-2xl shadow-orange-500/40">
                    Inscrire mon établissement
                  </button>
                </Link>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-white/5 rounded-[3rem] backdrop-blur-sm"></div>
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" 
                  alt="Business Partner" 
                  className="relative rounded-[2.5rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <motion.div 
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-10 -left-10 glass-panel p-8 rounded-3xl shadow-2xl border-white/20"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center">
                      <Users size={32} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Nouveaux clients</p>
                      <p className="text-3xl font-black text-gray-900">+24%</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Download */}
      <section className="py-32 bg-yabiso-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-yabiso-orange/5 blur-[120px] rounded-full"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-yabiso-orange font-black uppercase tracking-[0.3em] text-xs">Prêt à explorer ?</span>
            <h2 className="text-5xl lg:text-6xl font-black mt-4 mb-8 tracking-tighter">Votre ville dans votre poche.</h2>
            <p className="text-xl text-yabiso-gray mb-16 max-w-2xl mx-auto leading-relaxed">
              Téléchargez l'application Ya Biso RDC dès maintenant et profitez de tous nos services où que vous soyez.
            </p>
            
            <div className="flex flex-wrap justify-center gap-8">
              <button className="group bg-yabiso-blue text-white px-10 py-5 rounded-[2rem] flex items-center gap-5 hover:bg-yabiso-orange transition-all duration-500 shadow-2xl shadow-blue-500/20 active:scale-95">
                <Smartphone size={40} className="group-hover:rotate-12 transition-transform" />
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Disponible sur</p>
                  <p className="text-xl font-black tracking-tight">App Store</p>
                </div>
              </button>
              <button className="group bg-yabiso-blue text-white px-10 py-5 rounded-[2rem] flex items-center gap-5 hover:bg-yabiso-orange transition-all duration-500 shadow-2xl shadow-blue-500/20 active:scale-95">
                <Globe size={40} className="group-hover:rotate-12 transition-transform" />
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Disponible sur</p>
                  <p className="text-xl font-black tracking-tight">Google Play</p>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
    </>
  );
}
