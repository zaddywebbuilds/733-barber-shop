const b = import.meta.env.BASE_URL;
const svcImg = (name: string) => `${b}services/${name}.jpg`;

export interface Service {
  id: string;
  name: string;
  emoji: string;
  shortDescription: string;
  price: number | null;
  priceFrom: number | null;
  verified: boolean;
  featured: boolean;
  image: string;
}

export const servicesData: Service[] = [
  {
    id: "coupe-homme",
    name: "Coupe Homme",
    emoji: "✂️",
    shortDescription: "Une coupe structurée selon votre cheveu, votre visage et votre manière de vous coiffer.",
    price: null,
    priceFrom: null,
    verified: true,
    featured: true,
    image: svcImg("coupe-homme"),
  },
  {
    id: "degrade",
    name: "Dégradé",
    emoji: "⚡",
    shortDescription: "Une transition propre et progressive, travaillée selon la hauteur et le contraste souhaités.",
    price: null,
    priceFrom: null,
    verified: true,
    featured: true,
    image: svcImg("degrade"),
  },
  {
    id: "taper",
    name: "Taper",
    emoji: "📐",
    shortDescription: "Finition sur les tempes et la nuque pour garder du volume tout en nettoyant les contours.",
    price: null,
    priceFrom: null,
    verified: true,
    featured: false,
    image: svcImg("taper"),
  },
  {
    id: "coupe-barbe",
    name: "Coupe + Barbe",
    emoji: "💈",
    shortDescription: "La prestation complète. Coupe et barbe travaillées ensemble pour un résultat harmonieux.",
    price: 30,
    priceFrom: null,
    verified: true,
    featured: true,
    image: svcImg("coupe-barbe"),
  },
  {
    id: "taille-barbe",
    name: "Taille de Barbe",
    emoji: "🪒",
    shortDescription: "Longueur, structure et contours travaillés pour une barbe propre et équilibrée.",
    price: null,
    priceFrom: null,
    verified: true,
    featured: false,
    image: svcImg("barbe"),
  },
  {
    id: "contours",
    name: "Contours",
    emoji: "✨",
    shortDescription: "Une remise au propre des lignes pour prolonger la netteté entre deux coupes.",
    price: null,
    priceFrom: null,
    verified: true,
    featured: false,
    image: svcImg("contours"),
  },
];

export const verifiedServices = servicesData.filter((s) => s.verified);
export const featuredServices  = servicesData.filter((s) => s.verified && s.featured);
