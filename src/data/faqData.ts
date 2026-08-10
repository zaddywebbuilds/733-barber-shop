export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FAQ[] = [
  {
    id: "rdv",
    question: "Comment prendre rendez-vous ?",
    answer:
      "Envoyez votre demande depuis le site. Le salon vous recontactera pour confirmer la prestation, le tarif et le créneau.",
  },
  {
    id: "photo",
    question: "Puis-je montrer une photo d'inspiration ?",
    answer:
      "Oui. Vous pouvez joindre des images à votre demande ou les présenter directement au barber lors de votre visite.",
  },
  {
    id: "degrade",
    question: "Comment choisir mon dégradé ?",
    answer:
      "La hauteur et le contraste peuvent être adaptés à votre visage, à vos cheveux et au style recherché. Le barber vous conseillera selon ce qui est réalisable.",
  },
  {
    id: "prix",
    question: "Quels sont vos tarifs ?",
    answer:
      "La coupe + barbe est à 30€. Contactez le salon ou consultez la fiche Google pour les tarifs complets et actualisés.",
  },
  {
    id: "confirmation",
    question: "Le rendez-vous envoyé depuis le site est-il confirmé immédiatement ?",
    answer:
      "Non. Il doit être validé par le salon. Vous recevrez une confirmation directement de la part de l'équipe.",
  },
  {
    id: "localisation",
    question: "Où se trouve le salon ?",
    answer:
      "Le 733 Barber Shop est situé à Six-Fours-les-Plages, dans le Var (83). Utilisez le bouton d'itinéraire pour accéder à la fiche Google Maps.",
  },
];
