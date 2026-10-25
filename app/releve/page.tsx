"use client";

import Link from "next/link";
import { useState } from "react";
import { detecter, type Fantome } from "@/lib/detect";
import { Paywall } from "./paywall";
import { Guide } from "./guide";

const euros = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 0 });
const euros2 = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const VISIBLES = 2;
const MODE_TEST = process.env.NEXT_PUBLIC_MODE_TEST === "1";

async function lire(fichier: File): Promise<string> {
  const buf = await fichier.arrayBuffer();
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(buf);
  } catch {
    return new TextDecoder("windows-1252").decode(buf);
  }
}

export default function Releve() {
  const [liste, setListe] = useState<Fantome[] | null>(null);
  const [erreur, setErreur] = useState("");
  const [debloque, setDebloque] = useState(false);
  const [resilies, setResilies] = useState<string[]>([]);

  const choisir = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setErreur("");
    if (f.size > 5_000_000) { setErreur("Ce fichier est trop gros (5 Mo maximum)."); return; }
    try {
      setListe(detecter(await lire(f)));
    } catch (err) {
      setListe(null);
      setErreur(err instanceof Error ? err.message : "Ce fichier n'a pas pu être lu.");
    }
  };

  if (liste === null) {
    return (
      <main className="mx-auto max-w-2xl px-5 pb-8 pt-10">
        <h1 className="font-titre text-3xl font-bold leading-tight">Dépose ton relevé bancaire.</h1>
        <p className="mt-4 text-lg leading-relaxed">
          Un fichier CSV, que tu télécharges depuis l'espace en ligne de ta banque (cherche « exporter » ou
          « télécharger » dans tes opérations). Prends trois mois si tu peux : c'est ce qui permet de repérer ce qui revient.
        </p>
        <label className="mt-8 flex min-h-14 w-full cursor-pointer items-center justify-center rounded-lg bg-braise px-6 py-4 text-lg font-bold text-creme">
          Choisir mon fichier CSV
          <input type="file" accept=".csv,text/csv,text/plain" onChange={choisir} className="sr-only" />
        </label>
        {erreur && <p role="alert" className="mt-4 border-l-4 border-braise pl-3 font-bold">{erreur}</p>}
        <p className="mt-6 text-sm text-encre/70">
          Ton relevé reste dans ton navigateur : rien n'est envoyé ni enregistré.
        </p>
      </main>
    );
  }

  const total = liste.reduce((s, f) => s + f.annuel, 0);

  if (liste.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-5 pb-8 pt-10">
        <h1 className="font-titre text-3xl font-bold leading-tight">Aucun prélèvement mensuel repéré.</h1>
        <p className="mt-4 text-lg leading-relaxed">
          Soit ton relevé est trop court (il faut au moins deux mois), soit il n'y a rien de régulier. Réessaie avec trois mois d'opérations.
        </p>
        <button onClick={() => setListe(null)} className="mt-8 rounded-lg bg-braise px-6 py-4 font-bold text-creme">Choisir un autre fichier</button>
      </main>
    );
  }

  if (debloque) {
    const economise = liste.filter((f) => resilies.includes(f.nom)).reduce((t, f) => t + f.annuel, 0);
    const bascule = (nom: string) =>
      setResilies((r) => (r.includes(nom) ? r.filter((x) => x !== nom) : [...r, nom]));
    return (
      <main className="mx-auto max-w-2xl px-5 pb-8 pt-10">
        <h1 className="font-titre text-3xl font-bold leading-tight">Ton audit complet.</h1>
        <p className="mt-4 font-titre text-5xl font-bold text-braise">{euros(economise)} €</p>
        <p className="mt-1 text-lg">économisés par an sur {euros(total)} € de prélèvements. Coche chaque abonnement résilié.</p>
        <ol className="mt-8 space-y-4">
          {liste.map((f) => (
            <li key={f.nom} className="rounded-lg border-2 border-encre p-4">
              <label className="flex min-h-11 cursor-pointer items-start gap-3">
                <input type="checkbox" checked={resilies.includes(f.nom)} onChange={() => bascule(f.nom)} className="mt-1 h-6 w-6 accent-braise" />
                <span>
                  <span className={resilies.includes(f.nom) ? "font-bold line-through" : "font-bold"}>{f.nom}</span>
                  <span className="block font-titre text-3xl font-bold text-braise">{euros(f.annuel)} € par an</span>
                  <span className="block text-sm text-encre/70">{euros2(f.mensuel)} € par mois, vu {f.occurrences} fois. J'ai résilié</span>
                </span>
              </label>
              <Guide nom={f.nom} />
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-encre/70">Vérifie chaque ligne avant de résilier : un prélèvement utile peut s'y trouver.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-5 pb-8 pt-10">
      <h1 className="font-titre text-3xl font-bold leading-tight">
        {liste.length} prélèvement{liste.length > 1 ? "s" : ""} qui reviennent chaque mois.
      </h1>
      <p className="mt-4 font-titre text-5xl font-bold text-braise">{euros(total)} €</p>
      <p className="mt-1 text-lg">par an en tout, du plus cher au moins cher.</p>

      <ol className="mt-8 space-y-4">
        {liste.map((f, i) =>
          i < VISIBLES ? (
            <li key={f.nom} className="rounded-lg border-2 border-encre p-4">
              <p className="font-bold">{f.nom}</p>
              <p className="font-titre text-3xl font-bold text-braise">{euros(f.annuel)} € par an</p>
              <p className="text-sm text-encre/70">{euros2(f.mensuel)} € par mois, vu {f.occurrences} fois</p>
            </li>
          ) : (
            <li key={f.nom} className="rounded-lg border-2 border-dashed border-encre/40 p-4 text-encre/60">
              <p className="font-bold">{f.nom}</p>
              <p className="text-xl font-bold">••• € par an</p>
              <p className="text-sm">Verrouillé</p>
            </li>
          )
        )}
      </ol>

      <Paywall total={total} nb={liste.length} modeTest={MODE_TEST} onTest={() => setDebloque(true)} />
      <p className="mt-4 text-sm text-encre/70">
        Fantômes repère les prélèvements mensuels de montant stable. Vérifie chaque ligne avant de résilier : un prélèvement utile peut s'y trouver.
      </p>
      <div className="mt-6 flex gap-5">
        <button onClick={() => setListe(null)} className="py-3 font-bold underline">Choisir un autre fichier</button>
        <Link href="/" className="py-3 font-bold underline">Accueil</Link>
      </div>
    </main>
  );
}
