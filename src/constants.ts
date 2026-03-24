import { 
  UtensilsCrossed, 
  Bed, 
  CarTaxiFront, 
  Compass, 
  Ticket, 
  Gamepad2, 
  HeartPulse, 
  ShieldCheck,
  Search,
  MapPin,
  Heart,
  User,
  ShoppingBag,
  Globe,
  Calendar
} from 'lucide-react';

export const CATEGORIES = [
  { 
    id: 'restaurant', 
    label: 'Restaurant', 
    icon: UtensilsCrossed, 
    color: 'bg-orange-50 text-yabiso-orange border-orange-100',
    hoverColor: 'hover:bg-yabiso-orange hover:text-white'
  },
  { 
    id: 'hebergement', 
    label: 'Hébergement', 
    icon: Bed, 
    color: 'bg-blue-50 text-yabiso-blue border-blue-100',
    hoverColor: 'hover:bg-yabiso-blue hover:text-white'
  },
  { 
    id: 'mobilite', 
    label: 'Mobilité', 
    icon: CarTaxiFront, 
    color: 'bg-yellow-50 text-yabiso-gold border-yellow-100',
    hoverColor: 'hover:bg-yabiso-gold hover:text-yabiso-blue'
  },
  { 
    id: 'tourisme', 
    label: 'Tourisme', 
    icon: Compass, 
    color: 'bg-green-50 text-yabiso-green border-green-100',
    hoverColor: 'hover:bg-yabiso-green hover:text-white'
  },
  { 
    id: 'evenements', 
    label: 'Évènements', 
    icon: Ticket, 
    color: 'bg-purple-50 text-purple-600 border-purple-100',
    hoverColor: 'hover:bg-purple-600 hover:text-white'
  },
  { 
    id: 'salle', 
    label: 'Salles & Jeux', 
    icon: Gamepad2, 
    color: 'bg-pink-50 text-pink-600 border-pink-100',
    hoverColor: 'hover:bg-pink-600 hover:text-white'
  },
  { 
    id: 'urgence', 
    label: 'Urgence Médicale', 
    icon: HeartPulse, 
    color: 'bg-red-50 text-red-600 border-red-100',
    hoverColor: 'hover:bg-red-600 hover:text-white'
  },
  { 
    id: 'securite', 
    label: 'Sécurité', 
    icon: ShieldCheck, 
    color: 'bg-slate-50 text-slate-600 border-slate-100',
    hoverColor: 'hover:bg-slate-600 hover:text-white'
  },
];

export const NAV_LINKS = [
  { label: 'Explorer', href: '/explorer' },
  { label: 'Services', href: '/services' },
  { label: 'Partenaires', href: '/partenaires' },
  { label: 'À propos', href: '/about' },
];

export const CITIES = [
  "Kinshasa", "Lubumbashi", "Goma", "Bukavu", "Kisangani", "Matadi", "Mbuji-Mayi"
];
