import { motion } from 'motion/react';
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  Globe,
  Zap,
  Award,
  TrendingUp
} from 'lucide-react';
import SEO from '../components/SEO';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Passion Locale",
      description: "Nous sommes fiers de nos racines congolaises et travaillons chaque jour pour valoriser notre pays."
    },
    {
      icon: Users,
      title: "Communauté d'abord",
      description: "Notre priorité est de créer de la valeur pour nos utilisateurs et partenaires congolais."
    },
    {
      icon: Zap,
      title: "Innovation Continue",
      description: "Nous repoussons constamment les limites pour offrir la meilleure expérience digitale."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Nous visons l'excellence dans chaque aspect de notre service et de notre plateforme."
    }
  ];

  const team = [
    { name: "Emmanuel Kabongo", role: "CEO & Fondateur", avatar: "1" },
    { name: "Grace Mbuyi", role: "CTO", avatar: "2" },
    { name: "Patrick Tshisekedi", role: "Head of Operations", avatar: "3" },
    { name: "Sarah Mukendi", role: "Head of Partnerships", avatar: "4" }
  ];

  const milestones = [
    { year: "2024", title: "Lancement", desc: "Ya Biso voit le jour à Kinshasa" },
    { year: "2025", title: "Expansion", desc: "Déploiement dans 7 villes de la RDC" },
    { year: "2025", title: "50K Utilisateurs", desc: "Franchissement du cap des 50,000 utilisateurs" },
    { year: "2026", title: "1000+ Partenaires", desc: "Plus de 1000 établissements partenaires" }
  ];

  return (
    <>
      <SEO 
        title="À Propos de Ya Biso RDC | Notre Histoire, Mission & Équipe"
        description="Ya Biso est née en 2024 à Kinshasa avec la mission de démocratiser l'accès aux services en RDC. Découvrez notre histoire, nos valeurs et l'équipe derrière la première super-app congolaise."
        keywords="à propos Ya Biso, histoire Ya Biso, équipe Ya Biso, startup RDC, innovation Congo, entreprise congolaise"
        canonical="https://yabiso-rdc.com/about"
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
              À propos de <span className="text-yabiso-orange">Ya Biso</span>
            </h1>
            <p className="text-xl text-white/70 mb-12">
              La première super-app 100% congolaise qui révolutionne l'accès aux services en RDC
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-yabiso-orange font-bold uppercase tracking-widest text-sm">Notre Histoire</span>
              <h2 className="text-5xl font-black mt-4 mb-8 leading-tight text-yabiso-blue">
                Née d'une vision congolaise
              </h2>
              <div className="space-y-6 text-yabiso-gray text-lg leading-relaxed">
                <p>
                  Ya Biso est née de la volonté de créer une solution digitale adaptée aux réalités congolaises. 
                  Nous avons constaté que les Congolais méritaient une plateforme qui comprend leurs besoins spécifiques 
                  et facilite leur quotidien.
                </p>
                <p>
                  Fondée en 2024 à Kinshasa, Ya Biso s'est rapidement imposée comme la référence pour découvrir, 
                  réserver et commander des services à travers la RDC. Notre mission est simple : rendre la vie 
                  des Congolais plus facile grâce à la technologie.
                </p>
                <p>
                  Aujourd'hui, nous sommes fiers de servir plus de 50,000 utilisateurs et de collaborer avec 
                  plus de 1,000 établissements partenaires dans 7 villes du pays.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-yabiso-orange/10 blur-3xl rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" 
                alt="Team" 
                className="relative rounded-[3rem] shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-yabiso-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-yabiso-blue to-yabiso-blue/90 text-white rounded-[3rem] p-12"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-black mb-6">Notre Mission</h3>
              <p className="text-white/80 text-lg leading-relaxed">
                Démocratiser l'accès aux services de qualité en RDC en créant une plateforme digitale 
                intuitive, fiable et adaptée aux besoins des Congolais. Nous voulons que chaque Congolais 
                puisse facilement découvrir, réserver et profiter des meilleurs services de son pays.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-yabiso-orange to-orange-600 text-white rounded-[3rem] p-12"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <Eye size={32} />
              </div>
              <h3 className="text-3xl font-black mb-6">Notre Vision</h3>
              <p className="text-white/90 text-lg leading-relaxed">
                Devenir la super-app de référence en Afrique centrale, en commençant par la RDC. 
                Nous imaginons un futur où chaque Congolais a accès à tous les services dont il a besoin 
                en quelques clics, contribuant ainsi au développement économique et digital du pays.
              </p>
            </motion.div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-yabiso-blue">Nos Valeurs</h2>
            <p className="text-yabiso-gray text-xl">Ce qui guide nos actions au quotidien</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-yabiso-orange/10 text-yabiso-orange flex items-center justify-center mb-6">
                  <value.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-black text-yabiso-blue mb-3">{value.title}</h3>
                <p className="text-yabiso-gray leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-yabiso-blue">Notre Parcours</h2>
            <p className="text-yabiso-gray text-xl">Les étapes clés de notre croissance</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-yabiso-orange/20 -translate-x-1/2"></div>
              
              {milestones.map((milestone, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className={`relative flex items-center gap-8 mb-16 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className="bg-white rounded-3xl p-8 shadow-lg inline-block">
                      <div className="text-yabiso-orange font-black text-4xl mb-2">{milestone.year}</div>
                      <h3 className="text-2xl font-black text-yabiso-blue mb-2">{milestone.title}</h3>
                      <p className="text-yabiso-gray">{milestone.desc}</p>
                    </div>
                  </div>
                  
                  <div className="w-6 h-6 rounded-full bg-yabiso-orange border-4 border-white shadow-lg z-10"></div>
                  
                  <div className="flex-1"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-yabiso-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-yabiso-blue">Notre Équipe</h2>
            <p className="text-yabiso-gray text-xl">Les talents qui font Ya Biso</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="relative mb-6 inline-block">
                  <div className="absolute -inset-2 bg-yabiso-orange/20 rounded-3xl blur-xl group-hover:bg-yabiso-orange/30 transition-all"></div>
                  <img 
                    src={`https://i.pravatar.cc/300?u=team${member.avatar}`} 
                    alt={member.name}
                    className="relative w-48 h-48 rounded-3xl object-cover shadow-xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-black text-yabiso-blue mb-2">{member.name}</h3>
                <p className="text-yabiso-orange font-bold uppercase tracking-widest text-xs">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-yabiso-blue text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-black mb-6 text-white">Rejoignez l'aventure</h2>
            <p className="text-xl text-white/70 mb-12">
              Que vous soyez utilisateur ou partenaire, Ya Biso est là pour vous accompagner
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="btn-primary px-12 py-5 text-lg">
                Télécharger l'app
              </button>
              <button className="bg-white/10 backdrop-blur-sm text-white px-12 py-5 rounded-[2rem] font-bold hover:bg-white/20 transition-all border border-white/20">
                Devenir Partenaire
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
