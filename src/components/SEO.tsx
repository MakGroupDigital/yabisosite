import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  canonical?: string;
}

export default function SEO({ 
  title = "Ya Biso RDC - Super-App Congolaise | Restaurant, Hôtel, Transport & Plus",
  description = "Ya Biso RDC est la première super-app 100% congolaise. Réservez restaurants, hôtels, taxis et bien plus à Kinshasa, Lubumbashi, Goma et partout en RDC.",
  keywords = "Ya Biso, RDC, Congo, Kinshasa, restaurant, hôtel, taxi, réservation, mobile money",
  ogImage = "https://yabiso-rdc.com/og-image.jpg",
  canonical
}: SEOProps) {
  const url = canonical || window.location.href;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={url} />
      
      {/* Twitter */}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      
      {/* Canonical */}
      <link rel="canonical" href={url} />
    </Helmet>
  );
}
