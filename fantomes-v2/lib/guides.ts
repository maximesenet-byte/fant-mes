export type Guide = {
  slug: string;
  cles: string[];
  marque: string;
  titre: string;
  etapes: string[];
  note?: string;
  lettre?: boolean;
  source?: string;
};

// Chaque guide vient de pages d'aide officielles ou de plusieurs sources concordantes
// (vérifiées en octobre et décembre 2026). L'ordre compte : le premier guide qui correspond gagne.
export const guides: Guide[] = [
  {
    slug: "netflix",
    cles: ["NETFLIX"],
    marque: "Netflix",
    titre: "Netflix",
    etapes: [
      "Connecte-toi sur netflix.com ou dans l'application.",
      "Clique sur ton profil, puis sur « Compte ».",
      "Dans « Abonnement », clique sur « Annuler l'abonnement » et confirme.",
    ],
    note: "Tu gardes l'accès jusqu'à la fin de la période déjà payée. Si Netflix est facturé par ton opérateur (Orange, SFR, Bouygues, Canal+), résilie depuis l'espace client de l'opérateur.",
  },
  {
    slug: "disney-plus",
    cles: ["DISNEY"],
    marque: "Disney+",
    titre: "Disney+",
    etapes: [
      "Connecte-toi à ton compte Disney+.",
      "Ouvre la gestion de l'abonnement et choisis de résilier.",
    ],
    note: "Si c'est facturé par Apple ou Google, résilie là-bas. S'il est dans un pack Canal+, il faut résilier le pack entier depuis l'espace Canal+. Tu gardes l'accès jusqu'à la fin de la période payée.",
  },
  {
    slug: "spotify",
    cles: ["SPOTIFY"],
    marque: "Spotify",
    titre: "Spotify",
    etapes: [
      "Connecte-toi à ton compte Spotify depuis le site.",
      "Ouvre la gestion de ton abonnement et annule-le.",
    ],
    note: "La résiliation se fait directement depuis le compte.",
  },
  {
    slug: "deezer",
    cles: ["DEEZER"],
    marque: "Deezer",
    titre: "Deezer",
    etapes: [
      "Connecte-toi à Deezer sur le site ou dans l'application.",
      "Ouvre les paramètres, puis « Gérer mon abonnement ».",
      "Choisis « Résilier mon abonnement » et confirme.",
    ],
    note: "Tu gardes Premium jusqu'à la fin de la période payée. Si tu t'es abonné via Apple, Google Play ou ton opérateur, c'est chez eux qu'il faut résilier.",
    source: "support.deezer.com",
  },
  {
    slug: "amazon-prime",
    cles: ["AMAZON PRIME", "AMZN PRIME", "AMZ PRIME", "AMAZONPRIME", "PRIME VIDEO"],
    marque: "Amazon Prime",
    titre: "Amazon Prime",
    etapes: [
      "Connecte-toi sur amazon.fr.",
      "Ouvre « Compte et listes », puis « Votre compte », puis « Prime ».",
      "Clique sur « Gérer l'abonnement », puis « Mettre fin à l'abonnement et aux avantages ». Amazon te propose plusieurs écrans pour te retenir : va jusqu'à la confirmation.",
    ],
    note: "Ton compte Amazon reste actif, seul Prime s'arrête. Si Prime est inclus dans ta Freebox, il se gère depuis ton espace abonné Free.",
  },
  {
    slug: "youtube-premium",
    cles: ["YOUTUBE"],
    marque: "YouTube Premium",
    titre: "YouTube Premium",
    etapes: [
      "Va sur youtube.com/paid_memberships avec le bon compte Google.",
      "Clique sur « Gérer l'abonnement », puis « Désactiver ».",
      "Clique sur « Continuer pour annuler », choisis une raison, puis « Oui, annuler ».",
    ],
    note: "Si c'est facturé par Google Play ou Apple, résilie depuis leurs réglages d'abonnements.",
    source: "support.google.com/youtube",
  },
  {
    slug: "canal-plus",
    cles: ["CANAL"],
    marque: "Canal+",
    titre: "Canal+",
    etapes: [
      "Connecte-toi à ton espace client Canal+.",
      "Ouvre la rubrique « Abonnement » et cherche l'option de résiliation.",
      "Garde la confirmation qui indique ta date de fin.",
    ],
    note: "Beaucoup d'offres Canal+ ont un engagement de 12 ou 24 mois : la date de fin est dans ton espace client. Si Canal+ est inclus dans ta box, c'est chez ton opérateur que ça se passe. En cas de blocage, la lettre recommandée reste possible.",
    lettre: true,
  },
  {
    slug: "basic-fit",
    cles: ["BASIC FIT", "BASICFIT"],
    marque: "Basic-Fit",
    titre: "Basic-Fit",
    etapes: [
      "Ouvre My Basic-Fit (site) ou l'appli Basic-Fit, ou passe au kiosk de ton club.",
      "Choisis de résilier ton abonnement et confirme.",
      "Compte quatre semaines de préavis avant le dernier prélèvement.",
    ],
    note: "Un abonnement avec engagement ne se résilie qu'une fois la durée d'engagement terminée. L'option Flex se résilie à tout moment, avec le même préavis de quatre semaines.",
    source: "basic-fit.com",
  },
  {
    slug: "fitness-park",
    cles: ["FITNESS PARK", "FITNESSPARK"],
    marque: "Fitness Park",
    titre: "Fitness Park",
    etapes: [
      "Selon ton contrat, tu peux passer par l'espace adhérent ou l'application My Fitness Park.",
      "Le plus sûr : un courrier recommandé avec accusé de réception au club où tu t'es inscrit, avec ton prénom, ton nom et ta date d'inscription.",
      "Pense à rendre ta carte d'accès au club.",
    ],
    note: "Les salles de sport fixent leurs propres conditions, avec souvent une période d'engagement. Vérifie ton contrat avant d'envoyer quoi que ce soit.",
    lettre: true,
  },
  {
    slug: "chatgpt-plus",
    cles: ["CHATGPT", "OPENAI"],
    marque: "ChatGPT Plus",
    titre: "ChatGPT Plus",
    etapes: [
      "Connecte-toi sur chatgpt.com.",
      "Clique sur ton icône de profil, puis « Paramètres ».",
      "Ouvre « Facturation » et, sous « Annuler le forfait », clique sur « Annuler ».",
    ],
    note: "Si tu t'es abonné depuis l'appli iPhone ou Android, il faut résilier chez Apple ou Google Play. Désinstaller l'appli ne résilie rien.",
    source: "help.openai.com",
  },
  {
    slug: "microsoft-365",
    cles: ["MICROSOFT", "MSFT"],
    marque: "Microsoft 365",
    titre: "Microsoft 365",
    etapes: [
      "Va sur account.microsoft.com/services/microsoft365 avec le compte qui a payé.",
      "Choisis « Annuler l'abonnement » (le bouton peut s'appeler « Mettre à niveau ou annuler ») et confirme.",
    ],
    note: "Fais-le plus de deux jours avant la date de facturation. Si tu l'as acheté sur l'App Store ou Google Play, c'est chez eux qu'il faut résilier.",
    source: "support.microsoft.com",
  },
  {
    slug: "uber-one",
    cles: ["UBER"],
    marque: "Uber One",
    titre: "Uber One",
    etapes: [
      "Ouvre l'application Uber ou Uber Eats, puis « Compte ».",
      "Touche « Uber One », puis « Gérer l'abonnement ».",
      "Touche « Mettre fin à l'abonnement » et confirme.",
    ],
    note: "Fais-le au moins 48 heures avant le renouvellement. Plus tard, le bouton peut disparaître : il faut alors passer par l'aide dans l'appli.",
    source: "uber.com",
  },
  {
    slug: "apple",
    cles: ["APPLE", "ITUNES"],
    marque: "Abonnement Apple",
    titre: "Abonnement payé via Apple",
    etapes: [
      "Sur ton iPhone, ouvre Réglages, puis touche ton nom.",
      "Touche « Abonnements », choisis le service, puis « Annuler l'abonnement ».",
    ],
    note: "Le libellé « APPLE.COM/BILL » regroupe tout ce que tu paies via l'App Store : iCloud, Apple Music, mais aussi des applis tierces. La liste dans Réglages te dit lequel.",
  },
  {
    slug: "google-play",
    cles: ["GOOGLE"],
    marque: "Abonnement Google",
    titre: "Abonnement payé via Google Play",
    etapes: [
      "Ouvre le Play Store, puis touche ta photo de profil.",
      "Va dans « Paiements et abonnements », puis « Abonnements ».",
      "Choisis le service et touche « Annuler ».",
    ],
  },
];

export const guideParDefaut: Guide = {
  slug: "",
  cles: [],
  marque: "",
  titre: "Comment résilier",
  etapes: [
    "Connecte-toi à ton espace client et cherche « Mon abonnement », « Gérer » ou « Résilier ».",
    "Si tu t'es abonné en ligne, le service doit aussi te laisser résilier en ligne (loi du 16 août 2022).",
    "Sinon, envoie une lettre recommandée avec accusé de réception : le modèle est ci-dessous.",
  ],
  lettre: true,
};

export function guidePour(nom: string): Guide {
  const n = nom.toUpperCase();
  return guides.find((g) => g.cles.some((c) => n.includes(c))) ?? guideParDefaut;
}

export function nomLisible(cle: string): string {
  const g = guidePour(cle);
  return g.marque || cle;
}

export function lettre(nom: string): string {
  return `[Ton prénom et nom]
[Ton adresse]
[Code postal et ville]

[Nom du service ou de l'entreprise]
[Adresse de résiliation]

Fait à [ville], le [date]

Objet : résiliation de mon abonnement ${nom} (contrat n° [numéro de client ou de contrat])

Madame, Monsieur,

Par la présente, je vous informe de ma volonté de résilier mon abonnement ${nom}, avec effet à la date la plus proche permise par mon contrat.

Je vous remercie de me confirmer par écrit la prise en compte de cette résiliation, ainsi que sa date d'effet.

Veuillez agréer, Madame, Monsieur, mes salutations distinguées.

[Ta signature]`;
}
