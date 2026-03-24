import { motion } from 'motion/react';
import { 
  Globe, 
  ShieldCheck, 
  Star, 
  Smartphone, 
  Clock, 
  CreditCard,
  Users,
  TrendingUp,
  CheckCircle2,
  Zap
} from 'lucide-react';
import SEO from '../components/SEO';

export default function Services() {
  const features = [
    {
      icon: Globe,
      title: "Tout-en-un",
      description: "Commandez votre repas, réservez votre hôtel, trouvez un taxi et bien plus encore, le tout dans une seule application.",
      color: "bg-blue-50 text-yabiso-blue"
    },
    {
      icon: ShieldCheck,
      title: "Paiements Sécurisés",
      description: "Payez en toute confiance via Mobile Money (CinetPay), PayPal ou carte bancaire avec un cryptage de niveau bancaire.",
      color: "bg-green-50 text-green-600"
    },
    {
      icon: Star,
      title: "Local & Fier",
      description: "Une plateforme 100% congolaise, pensée par des Congolais pour répondre aux réalités et besoins de la RDC.",
      color: "bg-orange-50 text-yabiso-orange"
    },
    {
      icon: Clock,
      title: "Service 24/7",
      description: "Notre équipe et nos partenaires sont disponibles jour et nuit pour répondre à tous vos besoins.",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: Users,
      title: "Communauté Active",
      description: "Rejoignez plus de 50,000 utilisateurs qui font confiance à Ya Biso pour leurs besoins quotidiens.",
      color: "bg-pink-50 text-pink-600"
    },
    {
      icon: Zap,
      title: "Réservation Instantanée",
      description: "Réservez et confirmez vos services en quelques secondes grâce à notre système optimisé.",
      color: "bg-yellow-50 text-yellow-600"
    }
  ];

  const stats = [
    { value: "50K+", label: "Utilisateurs Actifs" },
    { value: "1000+", label: "Partenaires" },
    { value: "7", label: "Villes Couvertes" },
    { value: "4.9/5", label: "Note Moyenne" }
  ];

  return (
    <>
      <SEO 
        title="Nos Services | Ya Biso RDC - Paiement Mobile Money, Réservation Instantanée"
        description="Découvrez tous les services Ya Biso : réservation instantanée, paiement sécurisé Mobile Money (CinetPay), support 24/7. Une plateforme 100% congolaise pour tous vos besoins."
        keywords="services Ya Biso, mobile money RDC, CinetPay, paiement sécurisé Congo, réservation en ligne RDC"
        canonical="https://yabiso-rdc.com/services"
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
              Nos <span className="text-yabiso-orange">Services</span>
            </h1>
            <p className="text-xl text-white/70 mb-12">
              Une plateforme complète pour tous vos besoins quotidiens en RDC
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
              >
                <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mb-6`}>
                  <feature.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-black text-yabiso-blue mb-4">{feature.title}</h3>
                <p className="text-yabiso-gray leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-yabiso-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-yabiso-orange font-bold uppercase tracking-widest text-sm">Comment ça marche</span>
              <h2 className="text-5xl font-black mt-4 mb-8 leading-tight">
                Simple, rapide et efficace
              </h2>
              
              <div className="space-y-8">
                {[
                  { step: "01", title: "Téléchargez l'app", desc: "Disponible sur iOS et Android, téléchargez Ya Biso gratuitement." },
                  { step: "02", title: "Créez votre compte", desc: "Inscription rapide en quelques secondes avec votre numéro de téléphone." },
                  { step: "03", title: "Explorez & Réservez", desc: "Parcourez les services, comparez et réservez en un clic." },
                  { step: "04", title: "Payez en sécurité", desc: "Choisissez votre mode de paiement préféré et confirmez." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-yabiso-orange text-white flex items-center justify-center font-black text-xl">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-yabiso-blue mb-2">{item.title}</h4>
                      <p className="text-yabiso-gray leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-yabiso-orange/10 blur-3xl rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=800&auto=format&fit=crop" 
                alt="App Usage" 
                className="relative rounded-[3rem] shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-yabiso-blue text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4">Ya Biso en chiffres</h2>
            <p className="text-white/70 text-xl">Notre impact sur la communauté congolaise</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-black text-yabiso-orange mb-4">{stat.value}</div>
                <div className="text-lg font-bold text-white/70 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-black mb-4">Modes de paiement</h2>
              <p className="text-yabiso-gray text-xl">Payez comme vous voulez, en toute sécurité</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Mobile Money", desc: "Airtel Money, M-Pesa, Orange Money via CinetPay", icon: Smartphone },
                { name: "Carte Bancaire", desc: "Visa, Mastercard acceptées", icon: CreditCard },
                { name: "PayPal", desc: "Paiement international sécurisé", icon: Globe }
              ].map((payment, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-yabiso-white rounded-3xl p-8 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center text-yabiso-orange mx-auto mb-6">
                    <payment.icon size={36} />
                  </div>
                  <h3 className="text-xl font-black text-yabiso-blue mb-3">{payment.name}</h3>
                  <p className="text-yabiso-gray">{payment.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-yabiso-white">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-yabiso-blue to-yabiso-blue/90 rounded-[4rem] p-16 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-yabiso-orange/20 blur-[120px] rounded-full"></div>
            <div className="relative z-10">
              <h2 className="text-5xl font-black mb-6">Prêt à commencer ?</h2>
              <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
                Téléchargez Ya Biso maintenant et découvrez une nouvelle façon de vivre la RDC
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <button className="btn-primary px-12 py-5 text-lg">
                  Télécharger l'app
                </button>
                <button className="bg-white/10 backdrop-blur-sm text-white px-12 py-5 rounded-[2rem] font-bold hover:bg-white/20 transition-all">
                  En savoir plus
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
