export const SITE = {
  name: "SYLK Conseils",
  tagline: "Conseil en gestion de patrimoine",
  email: "direction@sylkconseils.com",
  phone: "06.16.84.95.61",
  domain: "sylkconseils.com",
  linkedin: "https://www.linkedin.com/in/stephane-lawnicki",
  calendlyFooter:
    "https://calendly.com/syli-conseils/optimiser-vos-avantages-en-tant-qu-independant-clone",
  calendlyVideo: "https://calendly.com/sylkconseils-tb6p/30min",
  consultationBooking: "https://decouverte.sylkconseils.com",
  videoUrl:
    "https://video.wixstatic.com/video/aa7b5c_6670895ac8114377a301e565e62c0b72/file",
} as const;

export const NAV_EXPERTISES = [
  { href: "/expertises", label: "Vue d'ensemble" },
  { href: "/expertises/fiscalite", label: "Stratégie Fiscale" },
  { href: "/expertises/patrimoine", label: "Gestion de Patrimoine" },
  { href: "/expertises/transmission", label: "Transmission" },
  { href: "/expertises/retraite", label: "Retraite" },
] as const;

export const LEGAL_LINES = [
  "Courtier et Conseiller en investissements financiers enregistré auprès de la CNCEF, association agréée auprès de l'AMF",
  "Agent Immobilier — Carte Transaction sur Immeubles n° CPI69 012020 000 045246 enregistrée auprès de la CCI de Lyon",
  "Responsabilité civile professionnelle et garantie financière souscrites auprès de MMA IARD n°112 788 909",
  "SYLK Conseils SAS au capital de 1000 Euros — RCS Lyon 879 235 521 — SIRET 879 235 521 00017 — NAF 6619B — ORIAS n°1900 8912",
  "SYCLEA Finances EI — RCS Lyon 819 550 591 — SIRET 819 550 591 00021 — NAF 6622Z — ORIAS n°12500 6331",
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Stéphane a approche méthodique et une expertise d'une clarté rare qui permettent enfin de piloter sa fiscalité en toute confiance.",
    author: "Pierre L.",
    title: "Dirigeant, Paris",
    initial: "P",
  },
  {
    quote:
      "Moi qui redoutais le côté rébarbatif de la gestion de patrimoine, j'ai découvert une démarche fluide, percutante et absolument captivante.",
    author: "Sophie M.",
    title: "Chef d'entreprise, Lyon",
    initial: "S",
  },
  {
    quote:
      "C'est structuré, c'est méthodique et surtout on comprend tout : on sent tout de suite le pro qui maîtrise son sujet à 100 %",
    author: "Marc R.",
    title: "Médecin, Bordeaux",
    initial: "M",
  },
] as const;

export const BLOG_POSTS = [
  {
    category: "Fiscalité",
    title: "Loi de finances 2026 : les mesures clés pour les dirigeants",
    excerpt:
      "Plafonds d'investissement, évolution du barème de l'IR, ajustement de l'IFI et nouvelles obligations déclaratives : ce qu'il faut retenir pour votre stratégie patrimoniale.",
    img: "/img/blog/photo-1589829545856-d10d557cf95f.jpg",
    readTime: "6 min",
    date: "8 Juin 2026",
  },
  {
    category: "Retraite",
    title: "PER individuel ou collectif : lequel choisir en 2026 ?",
    excerpt:
      "Avec la montée en charge de la réforme des retraites, le choix du bon support d'épargne retraite devient déterminant pour optimiser vos revenus futurs et votre fiscalité.",
    img: "/img/blog/photo-1554224155-8d04cb21cd6c.jpg",
    readTime: "5 min",
    date: "1 Juin 2026",
  },
  {
    category: "Transmission",
    title: "Donation avant décès : les abattements à ne pas manquer",
    excerpt:
      "Anticiper la transmission de son patrimoine permet de bénéficier d'abattements renouvelables tous les 15 ans. Une stratégie trop souvent négligée par les chefs d'entreprise.",
    img: "/img/blog/donation-avant-deces.jpg",
    readTime: "4 min",
    date: "25 Mai 2026",
  },
  {
    category: "Immobilier",
    title: "LMNP après la réforme : la location meublée a-t-elle encore un avenir ?",
    excerpt:
      "Les récents ajustements fiscaux sur le régime LMNP rebattent les cartes de l'investissement locatif. Décryptage des opportunités qui subsistent pour les investisseurs avisés.",
    img: "/img/blog/photo-1564013799919-ab600027ffc6.jpg",
    readTime: "5 min",
    date: "18 Mai 2026",
  },
  {
    category: "Fiscalité Internationale",
    title: "Expatriation et optimisation fiscale : anticiper avant le départ",
    excerpt:
      "La gestion du patrimoine en contexte international nécessite une préparation minutieuse en amont du transfert de domicile fiscal pour éviter une double imposition et optimiser sa situation.",
    img: "/img/blog/photo-1486312338219-ce68d2c6f44d.jpg",
    readTime: "6 min",
    date: "11 Mai 2026",
  },
  {
    category: "Assurance-Vie",
    title: "Fonds euros vs unités de compte : quelle stratégie en 2026 ?",
    excerpt:
      "Avec des rendements fonds euros en légère remontée mais une inflation toujours présente, l'arbitrage entre sécurité et performance reste au cœur de toute stratégie d'assurance-vie.",
    img: "/img/blog/fonds-euros-unites-de-compte.jpg",
    readTime: "4 min",
    date: "4 Mai 2026",
  },
  {
    category: "Investissement",
    title: "SCPI et pierre papier : investir dans l'immobilier sans contrainte",
    excerpt:
      "Les SCPI confirment leur attractivité en 2026 avec des rendements stables et une diversification sectorielle croissante. Une solution adaptée aux profils recherchant un revenu complémentaire.",
    img: "/img/blog/photo-1460472178825-e5240623afd5.jpg",
    readTime: "5 min",
    date: "27 Avril 2026",
  },
  {
    category: "Stratégie Fiscale",
    title: "Optimiser la cession de votre entreprise en 2026",
    excerpt:
      "Anticiper les événements de liquidité est crucial pour éviter de subir une pression fiscale inadaptée et sécuriser la transition de votre patrimoine professionnel.",
    img: "/img/blog/photo-1454165804606-c3d57bc86b40.jpg",
    readTime: "5 min",
    date: "14 Mai 2026",
  },
  {
    category: "Ingénierie Patrimoniale",
    title: "L'art de la structuration en holding familiale",
    excerpt:
      "Découvrez comment l'outil sociétaire permet de centraliser la gouvernance de vos investissements tout en fluidifiant la transmission intergénérationnelle.",
    img: "/img/blog/photo-1507679799987-c73779587ccf.jpg",
    readTime: "7 min",
    date: "28 Avril 2026",
  },
  {
    category: "Réglementation",
    title: "Évolutions de l'IFI : ce qui change pour les non-résidents",
    excerpt:
      "Une analyse chirurgicale des dernières évolutions législatives et de leur impact direct sur l'immobilier détenu via des structures sociétaires complexes.",
    img: "/img/blog/photo-1486406146926-c627a92ad1ab.jpg",
    readTime: "4 min",
    date: "10 Avril 2026",
  },
  {
    category: "Stratégie Patrimoniale",
    title: "Inflation et épargne : adapter sa stratégie en période de tension",
    excerpt:
      "Face à une inflation persistante et des taux d'intérêt élevés, la préservation du pouvoir d'achat et la recherche de rendement réel imposent une refonte des allocations traditionnelles.",
    img: "/img/blog/inflation-epargne.jpg",
    readTime: "5 min",
    date: "12 Novembre 2024",
  },
  {
    category: "Fiscalité",
    title: "Loi de finances 2025 : ce qu'il faut anticiper dès maintenant",
    excerpt:
      "Les grandes orientations du prochain budget se dessinent. Anticiper les mesures fiscales à venir permet d'optimiser ses décisions de fin d'année et de sécuriser ses avantages.",
    img: "/img/blog/photo-1554224154-26032ffc0d07.jpg",
    readTime: "6 min",
    date: "8 Octobre 2024",
  },
  {
    category: "Retraite",
    title: "Réforme des retraites 2023 : quel impact sur votre planning patrimonial ?",
    excerpt:
      "Le recul de l'âge légal et l'évolution des règles de calcul rebattent les cartes de la planification retraite. Une mise à jour de votre stratégie d'épargne est plus que jamais nécessaire.",
    img: "/img/blog/photo-1434626881859-194d67b2b86f.jpg",
    readTime: "5 min",
    date: "25 Mai 2023",
  },
  {
    category: "Assurance-Vie",
    title: "Assurance-vie en 2023 : arbitrer entre sécurité et performance",
    excerpt:
      "Entre remontée des taux et volatilité des marchés, l'assurance-vie reste un pilier de la gestion patrimoniale. Analyse des stratégies d'arbitrage pour un couple rendement-risque optimisé.",
    img: "/img/blog/assurance-vie-arbitrage.jpg",
    readTime: "4 min",
    date: "14 Mars 2023",
  },
  {
    category: "Transmission",
    title: "Démembrement de propriété : une solution pour anticiper sa succession",
    excerpt:
      "Le démembrement croisé et la donation temporaire d'usufruit sont des outils puissants pour transmettre son patrimoine tout en conservant des revenus. Une technique trop peu exploitée.",
    img: "/img/blog/photo-1564069114553-7215e1ff1890.jpg",
    readTime: "5 min",
    date: "6 Septembre 2022",
  },
  {
    category: "Investissement",
    title: "Private equity et non-coté : investir dans l'économie réelle",
    excerpt:
      "Le capital-investissement séduit une clientèle patrimoniale croissante en quête de diversification et de rendement. Décryptage des véhicules d'investissement et de leurs spécificités fiscales.",
    img: "/img/blog/photo-1611974789855-9c2a0a7236a3.jpg",
    readTime: "6 min",
    date: "20 Février 2022",
  },
] as const;
