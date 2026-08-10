export interface Review {
  id: string;
  author: string;
  authorInitials: string;
  isLocalGuide: boolean;
  rating: number;
  text: string;
  time: string;
  featured: boolean;
}

export const reviews: Review[] = [
  {
    id: "christophe",
    author: "Christophe C.",
    authorInitials: "CC",
    isLocalGuide: true,
    rating: 5,
    text: "Première fois au 733 Barbershop, et clairement pas la dernière. Le salon est très propre et l'accueil est top. Les gars te mettent à l'aise dès que tu passes la porte, et surtout ils prennent le temps de poser des questions pour bien comprendre ce que tu veux avant de commencer. Coupe plus barbe avec François, 30 euros, résultat nickel. Je recommande.",
    time: "il y a 2 semaines",
    featured: true,
  },
  {
    id: "jobro",
    author: "Jo B.",
    authorInitials: "JB",
    isLocalGuide: false,
    rating: 5,
    text: "Bonjour — à peine arrivé on nous propose un café avec le sourire, une équipe professionnelle, un salon magnifique, un prix plus que abordable, une quantité de tondeuses impressionnante pour vous embellir. Que dire de mieux, à part bravo à toute cette équipe de professionnels ! Je recommande vivement, c'était une première fois dans ce salon, ce ne sera pas la dernière.",
    time: "il y a 4 mois",
    featured: true,
  },
  {
    id: "sasha",
    author: "Sasha R.",
    authorInitials: "SR",
    isLocalGuide: false,
    rating: 1,
    text: "Je suis très déçu de mon passage chez ce coiffeur. J'avais demandé un taper bas à blanc sur les côtés et à l'arrière, avec juste un petit ajustement en longueur. Malheureusement, le coiffeur a fait un taper haut sur les côtés, n'a pas touché l'arrière, et a coupé beaucoup trop de longueur, alors que j'avais précisé de garder un minimum. Résultat, je ne suis pas du tout satisfait.",
    time: "il y a un mois",
    featured: false,
  },
];

export const featuredReviews = reviews.filter((r) => r.featured);
export const positiveReviews = reviews.filter((r) => r.rating >= 4);
