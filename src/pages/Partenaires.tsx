import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  TrendingUp, 
  Users, 
  BarChart3,
  Smartphone,
  CreditCard,
  Headphones,
  Award,
  ArrowRight
} from 'lucide-react';
import SEO from '../components/SEO';

export default function Partenaires() {
  const benefits = [
    {
      icon: Users,
      title: "Visibilité Premium",
      description: "Accédez à plus de 50,000 utilisateurs actifs à travers la RDC et augmentez votre clientèle."
    },
    {
      icon: TrendingUp,
      title: "Croissance Garantie",
      description: "Nos partenaires constatent en moyenne une augmentation de 40% de leur chiffre d'affaires."
    },
    {
      icon: BarChart3,
      title: "Outils d'Analyse",
      description: "Tableau de bord complet avec statistiques en temps réel et rapports détaillés."
    },
    {
      icon: Smartphone,
      title: "Gestion Simplifiée",
      description: "Interface intuitive pour gérer vos réservations, disponibilités et services."
    },
    {
      icon: CreditCard,
      title: "Paiements Rapides",
      description: "Recevez vos paiements rapidement et en toute sécurité via notre système."
    },
    {
      icon: Headphones,
      title: "Support Dédié",
      description: "Une équipe à votre écoute 24/7 pour vous accompagner dans votre réussite."
    }
  ];

  const categories = [
    { name: "Restaurants & Cafés", count: "200+" },
    { name: "Hôtels & Hébergements", count: "150+" },
    { name: "Services de Transport", count: "300+" },
    { name: "Attractions Touristiques", count: "80+" },
    { name: "Salles & Événements", count: "120+" },
    { name: "Services d'Urgence", count: "50+" }
  ];

  const testimonials = [
    {
      name: "Restaurant Chez Ntemba",
      owner: "Marie Ntemba",
      text: "Depuis que nous sommes sur Ya Biso, notre clientèle a doublé. L'interface est simple et le support client excellent.",
      avatar: "1"
    },
    {
      name: "Hôtel Memling",
      owner: "Jean Kalala",
      text: "Ya Biso nous a permis d'atteindre une clientèle internationale. Les réservations n'ont jamais été aussi faciles.",
      avatar: "2"
    },
    {
      name: "Taxi Express Goma",
      owner: "Patrick Mukendi",
      text: "Grâce à Ya Biso, nous gérons notre flotte efficacement et nos chauffeurs sont toujours occupés.",
      avatar: "3"
    }
  ];

  return (
    <>
      <SEO 
        title="Devenir Partenaire | Ya Biso RDC - Propulsez votre Établissement"
        description="Rejoignez Ya Biso et connectez votre restaurant, hôtel ou service à plus de 50,000 utilisateurs en RDC. Visibilité premium, paiements sécurisés, support dédié."
        keywords="partenaire Ya Biso, inscrire restaurant RDC, partenaire hôtel Congo, business RDC, visibilité Kinshasa"
        canonical="https://yabiso-rdc.com/partenaires"
      />
      <main className="flex-grow pt-32">
      <section className="py-20 bg-gradient-to-br from-yabiso-blue to-yabiso-blue/90 text-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 text-yabiso-gold font-bold text-xs uppercase tracking-widest mb-6">
              Partenariat Business
            </div>
            <h1 className="text-6xl font-black mb-6 tracking-tighter text-white">
              Propulsez votre <span className="text-yabiso-orange">établissement</span>
            </h1>
            <p className="text-xl text-white/70 mb-12">
              Rejoignez l'écosystème Ya Biso et connectez-vous à des milliers de clients potentiels chaque jour
            </p>
            <button className="btn-primary px-12 py-5 text-lg shadow-2xl shadow-orange-500/40">
              Devenir Partenaire
            </button>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-yabiso-blue">Pourquoi devenir partenaire ?</h2>
            <p className="text-yabiso-gray text-xl">Les avantages d'être sur Ya Biso</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-yabiso-white rounded-3xl p-8 hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 rounded-2xl bg-yabiso-orange/10 text-yabiso-orange flex items-center justify-center mb-6">
                  <benefit.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-black text-yabiso-blue mb-4">{benefit.title}</h3>
                <p className="text-yabiso-gray leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-yabiso-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" 
                alt="Business Dashboard" 
                className="rounded-[3rem] shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-yabiso-orange font-bold uppercase tracking-widest text-sm">Comment ça marche</span>
              <h2 className="text-5xl font-black mt-4 mb-8 leading-tight text-yabiso-blue">
                Rejoignez-nous en 4 étapes simples
              </h2>
              
              <div className="space-y-6">
                {[
                  "Remplissez le formulaire d'inscription en ligne",
                  "Notre équipe vérifie votre établissement",
                  "Configurez votre profil et vos services",
                  "Commencez à recevoir des réservations !"
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-yabiso-orange text-white flex items-center justify-center font-bold text-sm">
                      {i + 1}
                    </div>
                    <p className="text-lg text-yabiso-blue font-medium pt-1">{step}</p>
                  </div>
                ))}
              </div>

              <button className="btn-primary mt-10 px-10 py-4">
                Commencer maintenant
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-yabiso-blue">Catégories de partenaires</h2>
            <p className="text-yabiso-gray text-xl">Nous accueillons tous types d'établissements</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="bg-gradient-to-br from-yabiso-blue to-yabiso-blue/90 text-white rounded-3xl p-8 hover:shadow-2xl transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-black">{cat.name}</h3>
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-yabiso-orange transition-colors">
                    <ArrowRight size={24} />
                  </div>
                </div>
                <p className="text-yabiso-gold font-bold text-lg">{cat.count} partenaires</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-yabiso-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-yabiso-blue">Ils nous font confiance</h2>
            <p className="text-yabiso-gray text-xl">Témoignages de nos partenaires</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-lg"
              >
                <div className="flex gap-1 mb-6 text-yabiso-gold">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Award key={s} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-yabiso-gray italic mb-6 leading-relaxed text-lg">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={`https://i.pravatar.cc/150?u=partner${t.avatar}`} 
                    alt={t.owner}
                    className="w-14 h-14 rounded-2xl object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <p className="font-black text-yabiso-blue">{t.owner}</p>
                    <p className="text-xs font-bold text-yabiso-orange uppercase tracking-widest">{t.name}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-yabiso-orange to-orange-600 rounded-[4rem] p-16 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-white/10 blur-[120px] rounded-full"></div>
            <div className="relative z-10">
              <h2 className="text-5xl font-black mb-6">Prêt à booster votre business ?</h2>
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                Rejoignez Ya Biso aujourd'hui et commencez à développer votre clientèle dès maintenant
              </p>
              <button className="bg-white text-yabiso-orange px-12 py-5 rounded-[2rem] font-black text-lg hover:bg-white/90 transition-all shadow-2xl">
                Inscrire mon établissement
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
