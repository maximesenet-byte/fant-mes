"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { detecter, type Fantome } from "@/lib/detect";
import { charger, effacer, enregistrer } from "@/lib/stockage";
import { Paywall } from "./paywall";
import { Guide } from "./guide";

const euros = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 0 });
const euros2 = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const VISIBLES = 2;
const MODE_TEST = process.env.NEXT_PUBLIC_MODE_TEST === "1";
const nomDe = (f: Fantome) => f.affiche ?? f.nom;

async function lire(fichier: File): Promise<string> {
  const buf = await fichier.arrayBuffer();
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(buf);
  } catch {
    return new TextDecoder("windows-1252").decode(buf);
  }
}

async function estPaye(sessionId: string): Promise<boolean> {
  try {
    const r = await fetch(`/api/verify?session_id=${encodeURIComponent(sessionId)}`, { cache: "no-store" });
    return r.ok && (await r.json()).paye === true;
  } catch {
    return false;
  }
}

export default function Releve() {
  const [pret, setPret] = useState(false);
  const [liste, setListe] = useState<Fantome[] | null>(null);
  const [erreur, setErreur] = useState("");
  const [debloque, setDebloque] = useState(false);
  const [sessionId, setSessionId] = useState<string | undefined>();
  const [resilies, setResilies] = useState<string[]>([]);
  const [annule, setAnnule] = useState(false);
  const [verification, setVerification] = useState(false);

  // Au chargement : on retrouve l'audit gardé dans ce navigateur et, au retour de Stripe, on vérifie le paiement.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const retour = params.get("session_id");
    setAnnule(params.get("annule") === "1");
    if (retour || params.has("annule")) window.history.replaceState(null, "", "/releve");

    const a = charger();
    if (a && a.liste.length > 0) {
      setListe(a.liste);
      setResilies(a.resilies);
    }
    const aVerifier = retour ?? a?.sessionId;
    if (a && aVerifier) {
      setVerification(true);
      estPaye(aVerifier).then((ok) => {
        if (ok) {
          setSessionId(aVerifier);
          setDebloque(true);
          enregistrer({ ...a, sessionId: aVerifier });
        } else if (retour) {
          setErreur("Le paiement n'est pas encore confirmé. Recharge la page dans une minute ; si rien ne change, écris-nous.");
        }
        setVerification(false);
      });
    } else if (retour && !a) {
      setErreur("Paiement reçu, mais ton audit n'est plus dans ce navigateur. Redépose ton relevé ici : il se débloquera tout seul.");
      setSessionId(retour);
    }
    setPret(true);
  }, []);

  const choisir = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setErreur("");
    if (f.size > 5_000_000) { setErreur("Ce fichier est trop gros (5 Mo maximum)."); return; }
    try {
      const l = detecter(await lire(f));
      setListe(l);
      setResilies([]);
      enregistrer({ liste: l, resilies: [], sessionId });
      if (!debloque && sessionId && (await estPaye(sessionId))) setDebloque(true);
    } catch (err) {
      setListe(null);
      setErreur(err instanceof Error ? err.message : "Ce fichier n'a pas pu être lu.");
    }
  };

  // Un paiement reste valable sur cet appareil : on peut analyser un nouveau relevé sans repayer.
  const recommencer = () => {
    setListe(null);
    setResilies([]);
    setErreur("");
    if (sessionId) enregistrer({ liste: [], resilies: [], sessionId });
    else effacer();
  };

  const toutEffacer = () => {
    effacer();
    setListe(null);
    setResilies([]);
    setDebloque(false);
    setSessionId(undefined);
  };

  if (!pret || verification) {
    return (
      <main className="mx-auto max-w-2xl px-5 pb-8 pt-10">
        <p className="text-lg" role="status">{verification ? "Vérification du paiement…" : "Chargement…"}</p>
      </main>
    );
  }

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
          Ton relevé est lu dans ton navigateur : il n'est jamais envoyé sur un serveur. Seule la liste des abonnements
          repérés est gardée sur cet appareil, pour que tu la retrouves ; tu peux l'effacer à tout moment.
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
        <button onClick={recommencer} className="mt-8 rounded-lg bg-braise px-6 py-4 font-bold text-creme">Choisir un autre fichier</button>
      </main>
    );
  }

  if (debloque) {
    const economise = liste.filter((f) => resilies.includes(f.nom)).reduce((t, f) => t + f.annuel, 0);
    const bascule = (nom: string) => {
      const r = resilies.includes(nom) ? resilies.filter((x) => x !== nom) : [...resilies, nom];
      setResilies(r);
      enregistrer({ liste, resilies: r, sessionId });
    };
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
                  <span className={resilies.includes(f.nom) ? "font-bold line-through" : "font-bold"}>{nomDe(f)}</span>
                  <span className="block font-titre text-3xl font-bold text-braise">{euros(f.annuel)} € par an</span>
                  <span className="block text-sm text-encre/70">{euros2(f.mensuel)} € par mois, vu {f.occurrences} fois. J'ai résilié</span>
                </span>
              </label>
              <Guide nom={f.nom} />
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-encre/70">
          Vérifie chaque ligne avant de résilier : un prélèvement utile peut s'y trouver. Ton audit et tes cases cochées
          restent sur cet appareil : reviens quand tu veux.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-5">
          <button onClick={recommencer} className="py-3 font-bold underline">Analyser un autre relevé</button>
          <button onClick={toutEffacer} className="py-3 font-bold underline">Effacer mes données de cet appareil</button>
        </div>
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
      {erreur && <p role="alert" className="mt-4 border-l-4 border-braise pl-3 font-bold">{erreur}</p>}

      <ol className="mt-8 space-y-4">
        {liste.map((f, i) =>
          i < VISIBLES ? (
            <li key={f.nom} className="rounded-lg border-2 border-encre p-4">
              <p className="font-bold">{nomDe(f)}</p>
              <p className="font-titre text-3xl font-bold text-braise">{euros(f.annuel)} € par an</p>
              <p className="text-sm text-encre/70">{euros2(f.mensuel)} € par mois, vu {f.occurrences} fois</p>
            </li>
          ) : (
            <li key={f.nom} className="rounded-lg border-2 border-dashed border-encre/40 p-4 text-encre/60">
              <p className="font-bold">{nomDe(f)}</p>
              <p className="text-xl font-bold">••• € par an</p>
              <p className="text-sm">Verrouillé</p>
            </li>
          )
        )}
      </ol>

      <Paywall total={total} nb={liste.length} modeTest={MODE_TEST} onTest={() => setDebloque(true)} annule={annule} />
      <p className="mt-4 text-sm text-encre/70">
        Fantômes repère les prélèvements mensuels de montant stable. Vérifie chaque ligne avant de résilier : un prélèvement utile peut s'y trouver.
      </p>
      <div className="mt-6 flex flex-wrap gap-x-5">
        <button onClick={recommencer} className="py-3 font-bold underline">Choisir un autre fichier</button>
        <button onClick={toutEffacer} className="py-3 font-bold underline">Effacer mes données</button>
        <Link href="/" className="py-3 font-bold underline">Accueil</Link>
      </div>
    </main>
  );
}
