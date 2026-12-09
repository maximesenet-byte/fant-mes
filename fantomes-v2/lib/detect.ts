import { nomLisible } from "./guides";

export type Fantome = { nom: string; affiche?: string; mensuel: number; annuel: number; occurrences: number };

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function lignes(texte: string, sep: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let q = false;
  const fin = () => {
    row.push(cell);
    cell = "";
    if (row.some((x) => x.trim() !== "")) rows.push(row);
    row = [];
  };
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (q) {
      if (c === '"') {
        if (texte[i + 1] === '"') { cell += '"'; i++; } else q = false;
      } else cell += c;
    } else if (c === '"') q = true;
    else if (c === sep) { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && texte[i + 1] === "\n") i++; fin(); }
    else cell += c;
  }
  fin();
  return rows;
}

function montant(s: string): number | null {
  let t = s.replace(/[\s\u00a0\u202f]/g, "");
  if (t.includes(",") && t.includes(".")) t = t.replace(/\./g, "");
  t = t.replace(",", ".").replace(/[^0-9.\-]/g, "");
  const n = parseFloat(t);
  return Number.isFinite(n) ? n : null;
}

function jour(s: string): number | null {
  const a = s.trim().match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/);
  if (a) return Date.UTC(+a[3] < 100 ? 2000 + +a[3] : +a[3], +a[2] - 1, +a[1]) / 864e5;
  const b = s.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (b) return Date.UTC(+b[1], +b[2] - 1, +b[3]) / 864e5;
  return null;
}

const MOTS_BRUITS = /\b(prlv|prelevement|sepa|cb|carte|paiement|pmt|vir|virement|ech|echeance|facture|fact|ref|mandat|le|du|de|des|la|eur)\b/g;

function cle(libelle: string): string {
  return norm(libelle)
    .replace(/\d+/g, " ")
    .replace(MOTS_BRUITS, " ")
    .replace(/[^a-z ]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1)
    .slice(0, 2)
    .join(" ");
}

export function detecter(texte: string): Fantome[] {
  const debut = texte.split(/\r?\n/).slice(0, 8).join("\n");
  const sep = [";", "\t", ","].map((s) => [s, debut.split(s).length] as const).sort((a, b) => b[1] - a[1])[0][0];
  const rows = lignes(texte, sep);
  const h = rows.findIndex((r) => r.some((c) => norm(c).includes("date")) && r.some((c) => /libell|label|descri|operation|intitule|detail|montant|amount|debit/.test(norm(c))));
  if (h < 0) throw new Error("Colonnes introuvables : le fichier doit avoir une ligne d'en-tête avec la date, le libellé et le montant.");
  const ent = rows[h].map(norm);
  const find = (re: RegExp) => ent.findIndex((c) => re.test(c));
  const iDate = find(/date/);
  const iLib = find(/libell|label|descri|operation|intitule|detail/);
  const iMont = find(/montant|amount/);
  const iDeb = find(/debit/);
  if (iDate < 0 || iLib < 0 || (iMont < 0 && iDeb < 0)) throw new Error("Colonnes introuvables : il faut la date, le libellé et le montant (ou le débit).");

  const groupes = new Map<string, { j: number; m: number }[]>();
  for (const r of rows.slice(h + 1)) {
    const j = jour(r[iDate] ?? "");
    if (j === null) continue;
    let m: number | null = null;
    if (iMont >= 0) {
      const v = montant(r[iMont] ?? "");
      if (v !== null && v < 0) m = -v;
    } else {
      const v = montant(r[iDeb] ?? "");
      if (v !== null && v !== 0) m = Math.abs(v);
    }
    if (m === null) continue;
    const k = cle(r[iLib] ?? "");
    if (!k) continue;
    groupes.set(k, [...(groupes.get(k) ?? []), { j, m }]);
  }

  const res: Fantome[] = [];
  for (const [k, e] of groupes) {
    if (e.length < 2) continue;
    e.sort((a, b) => a.j - b.j);
    const ms = e.map((x) => x.m).sort((a, b) => a - b);
    if (ms[ms.length - 1] / ms[0] > 1.15) continue;
    let mensuel = true;
    for (let i = 1; i < e.length; i++) {
      const ecart = e[i].j - e[i - 1].j;
      if (ecart < 24 || ecart > 38) mensuel = false;
    }
    if (!mensuel) continue;
    const med = ms[Math.floor(ms.length / 2)];
    res.push({ nom: k.toUpperCase(), affiche: nomLisible(k.toUpperCase()), mensuel: med, annuel: med * 12, occurrences: e.length });
  }
  return res.sort((a, b) => b.annuel - a.annuel);
}
