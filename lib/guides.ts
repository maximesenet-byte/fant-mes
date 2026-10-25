export type Guide = { cles: string[]; titre: string; etapes: string[]; note?: string; lettre?: boolean };

// Chaque guide vient de sources vérifiées (octobre 2026). À compléter service par service.
export const guides: Guide[] = [
  {
    cles: ["NETFLIX"],
    titre: "Netflix",
    etapes: [
      "Connecte-toi sur netflix.com ou dans l'application.",
      "Clique sur ton profil, puis sur « Compte ».",
      "Dans « Abonnement », clique sur « Annuler l'abonnement » et confirme.",
    ],
    note: "Tu gardes l'accès jusqu'à la fin de la période déjà payée. Si Netflix est facturé par ton opérateur (Orange, SFR, Bouygues, Canal+), résilie depuis l'espace client de l'opérateur.",
  },
  {
    cles: ["DISNEY"],
    titre: "Disney+",
    etapes: [
      "Connecte-toi à ton compte Disney+.",
      "Ouvre la gestion de l'abonnement et choisis de résilier.",
    ],
    note: "Si c'est facturé par Apple ou Google, résilie là-bas. S'il est dans un pack Canal+, il faut résilier le pack entier depuis l'espace Canal+. Tu gardes l'accès jusqu'à la fin de la période payée.",
  },
  {
    cles: ["SPOTIFY"],
    titre: "Spotify",
    etapes: [
      "Connecte-toi à ton compte Spotify depuis le site.",
      "Ouvre la gestion de ton abonnement et annule-le.",
    ],
    note: "La résiliation se fait directement depuis le compte.",
  },
  {
    cles: ["FITNESS PARK", "FITNESSPARK"],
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
    cles: ["APPLE"],
    titre: "Abonnement via Apple",
    etapes: [
      "Sur ton iPhone, ouvre Réglages, puis touche ton nom.",
      "Touche « Abonnements », choisis le service, puis « Annuler l'abonnement ».",
    ],
  },
  {
    cles: ["GOOGLE"],
    titre: "Abonnement via Google Play",
    etapes: [
      "Ouvre le Play Store, puis touche ta photo de profil.",
      "Va dans « Paiements et abonnements », puis « Abonnements ».",
      "Choisis le service et touche « Annuler ».",
    ],
  },
];

export const guideParDefaut: Guide = {
  cles: [],
  titre: "Comment résilier",
  etapes: [
    "Connecte-toi à ton espace client et cherche « Mon abonnement », « Gérer » ou « Résilier ».",
    "Si tu t'es abonné en ligne, le service doit aussi te laisser résilier en ligne (loi du 16 août 2022).",
    "Sinon, envoie une lettre recommandée avec accusé de réception : le modèle est ci-dessous.",
  ],
  lettre: true,
};

export function guidePour(nom: string): Guide {
  return guides.find((g) => g.cles.some((c) => nom.includes(c))) ?? guideParDefaut;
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
