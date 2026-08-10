import { Helmet } from "react-helmet-async";
import Hero from "../components/Hero";
import ManifestoSection from "../components/ManifestoSection";
import ServicesSection from "../components/ServicesSection";
import GalleryStrip from "../components/GalleryStrip";
import Reviews from "../components/Reviews";
import FAQ from "../components/FAQ";
import LocationSection from "../components/LocationSection";
import FinalCTA from "../components/FinalCTA";
import { businessConfig } from "../data/businessConfig";

const BASE = "https://zaddywebbuilds.github.io/733-barber-shop";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>{businessConfig.seo.title}</title>
        <meta name="description" content={businessConfig.seo.description} />
        <meta name="keywords" content={businessConfig.seo.keywords.join(", ")} />
        <link rel="canonical" href={BASE} />
        <meta property="og:title" content={businessConfig.seo.title} />
        <meta property="og:description" content={businessConfig.seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={BASE} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HairSalon",
          "name": businessConfig.displayName,
          "description": businessConfig.seo.description,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": businessConfig.address.street,
            "addressLocality": businessConfig.address.city,
            "postalCode": businessConfig.address.postalCode,
            "addressRegion": businessConfig.address.department,
            "addressCountry": "FR",
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": businessConfig.address.coordinates.latitude,
            "longitude": businessConfig.address.coordinates.longitude,
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": businessConfig.rating.score,
            "reviewCount": businessConfig.rating.count,
          },
          "url": BASE,
          "hasMap": businessConfig.googleMapsUrl,
        })}</script>
      </Helmet>
      <main id="main-content">
        <Hero />
        <ManifestoSection />
        <ServicesSection />
        <GalleryStrip />
        <Reviews />
        <FAQ />
        <LocationSection />
        <FinalCTA />
      </main>
    </>
  );
}
