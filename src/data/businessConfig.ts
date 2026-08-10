export const businessConfig = {
  name: "733 Barber Shop",
  displayName: "733 Barber Shop",
  tagline: "Coupe. Barbe. Caractère.",
  category: "Barbier & Coiffeur Homme",

  address: {
    verified: true,
    street: "",
    postalCode: "83140",
    city: "Six-Fours-les-Plages",
    department: "Var",
    country: "France",
    coordinates: {
      latitude: 43.0942515,
      longitude: 5.835784,
    },
  },

  googleMapsUrl:
    "https://www.google.com/maps/place/733+barber+shop+-+Coiffeur+,+Barbier+sur+Six-Fours/@43.0942515,5.835784,17z",

  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2900!2d5.835784!3d43.0942515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12c9038d552fe977%3A0xf9ea1b9e49060810!2s733%20barber%20shop!5e0!3m2!1sfr!2sfr!4v1700000000000",

  phone: {
    verified: false,
    display: "",
    international: "",
  },

  email: {
    verified: false,
    value: "",
  },

  booking: {
    verified: false,
    instantBookingEnabled: false,
    externalBookingUrl: "",
    requestFormEnabled: true,
  },

  openingHours: {
    verified: false,
    monday: null,
    tuesday: null,
    wednesday: null,
    thursday: null,
    friday: null,
    saturday: null,
    sunday: null,
  },

  socialMedia: {
    instagram: { verified: false, url: "" },
    tiktok: { verified: false, url: "" },
    facebook: { verified: false, url: "" },
  },

  rating: {
    score: 4.7,
    count: 90,
  },

  seo: {
    title: "733 Barber Shop | Barbier Six-Fours-les-Plages — Coupe, Dégradé & Barbe",
    description:
      "733 Barber Shop à Six-Fours-les-Plages (Var) — coupe homme, dégradé, taper, contours nets et barbe sur-mesure. Salon professionnel. Note 4,7/5 sur Google. Prenez rendez-vous en ligne.",
    keywords: [
      "barbier Six-Fours",
      "barber shop Six-Fours-les-Plages",
      "coiffeur homme Six-Fours",
      "coupe homme Six-Fours",
      "dégradé Six-Fours",
      "taper fade Six-Fours",
      "taille de barbe Six-Fours",
      "barber Var",
      "coiffeur homme 83140",
      "salon homme Six-Fours",
      "barber shop Var",
      "733 barbershop",
      "coiffeur Six-Fours",
    ],
  },
};

export type BusinessConfig = typeof businessConfig;
