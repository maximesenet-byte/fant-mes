import type { Fantome } from "./detect";

// Tout reste dans le navigateur de la personne (localStorage). Rien ne part sur un serveur.
const CLE = "fantomes:audit";

export type Audit = { liste: Fantome[]; sessionId?: string; resilies: string[] };

export function charger(): Audit | null {
  try {
    const brut = window.localStorage.getItem(CLE);
    if (!brut) return null;
    const a = JSON.parse(brut) as Audit;
    return Array.isArray(a.liste) ? { ...a, resilies: a.resilies ?? [] } : null;
  } catch {
    return null;
  }
}

export function enregistrer(a: Audit) {
  try {
    window.localStorage.setItem(CLE, JSON.stringify(a));
  } catch {
    /* navigation privée ou stockage plein : on continue sans */
  }
}

export function effacer() {
  try {
    window.localStorage.removeItem(CLE);
  } catch {
    /* rien à faire */
  }
}
