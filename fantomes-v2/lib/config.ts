// ─────────────────────────────────────────────────────────────
// TES INFOS : c'est le seul fichier à remplir.
// Remplis chaque ligne entre les guillemets, puis téléverse ce fichier sur GitHub.
// Tant qu'une ligne est vide, le site affiche « [À compléter] » à sa place.
// ─────────────────────────────────────────────────────────────
export const EDITEUR = {
  nom: "", // ton prénom et ton nom, comme sur ton avis de situation INSEE
  adresse: "", // l'adresse de ta micro-entreprise
  siret: "", // les 14 chiffres reçus après ton inscription
  email: "", // l'adresse où les clients t'écrivent (remboursements, questions)
};

// Le médiateur de la consommation auquel tu adhères (obligatoire pour vendre à des particuliers).
export const MEDIATEUR = {
  nom: "",
  site: "",
};

export const PRIX = 19;

const aCompleter = (v: string, quoi: string) => v.trim() || `[À compléter : ${quoi}]`;

export const EMAIL_CONTACT = aCompleter(EDITEUR.email, "email de contact");
export const NOM_EDITEUR = aCompleter(EDITEUR.nom, "prénom et nom");
export const ADRESSE_EDITEUR = aCompleter(EDITEUR.adresse, "adresse");
export const SIRET = aCompleter(EDITEUR.siret, "SIRET");
export const NOM_MEDIATEUR = aCompleter(MEDIATEUR.nom, "nom du médiateur");
export const SITE_MEDIATEUR = aCompleter(MEDIATEUR.site, "site du médiateur");
