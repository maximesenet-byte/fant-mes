"use client";

import { useState } from "react";
import Link from "next/link";
import { EMAIL_CONTACT, PRIX } from "@/lib/config";

const euros = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 0 });

const faq = [
  {
    q: "Est-ce que ça marche pour mon cas ?",
    r: "Fantômes repère les prélèvements mensuels de montant stable à partir d'un export CSV de ton compte. Tu vois la liste avant de payer : si elle ne te parle pas, ne débloque pas.",
  },
  {
    q: "Combien de temps ça me prend ?",
    r: "Deux minutes pour déposer ton relevé et voir la liste. Ensuite, chaque abonnement se résilie en quelques clics selon le guide indiqué.",
  },
  {
    q: "Qu'est-ce qui se passe si je veux arrêter ?",
    r: "Rien à arrêter : c'est un paiement unique, sans abonnement. Et si l'audit ne te convient pas, la garantie te rembourse.",
  },
  {
    q: "Mon relevé est-il envoyé quelque part ?",
    r: "Non. L'analyse se fait dans ton navigateur. Le paiement passe par Stripe, qui ne voit jamais ton relevé.",
  },
  {
    q: "À quoi sert exactement ce que je paie ?",
    r: "À débloquer tous les montants, la liste complète classée par coût annuel, et pour chaque ligne la démarche pour résilier, avec une lettre prête quand le service l'exige.",
  },
];

type Props = { total: number; nb: number; modeTest: boolean; onTest: () => void; annule: boolean };

export function Paywall({ total, nb, modeTest, onTest, annule }: Props) {
  const part = Math.max(1, Math.round((PRIX / total) * 100));
  const [accord, setAccord] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [message, setMessage] = useState(annule ? "Paiement annulé : rien n'a été débité. Tu peux réessayer quand tu veux." : "");

  const payer = async () => {
    setMessage("");
    setEnvoi(true);
    try {
      const r = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ renonciation: accord }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.url) {
        window.location.href = d.url;
        return;
      }
      setMessage(
        r.status === 503
          ? "Le paiement ouvre très bientôt. Garde cette page : ton audit reste enregistré dans ce navigateur."
          : "Le paiement n'a pas pu démarrer. Réessaie dans un instant."
      );
    } catch {
      setMessage("Pas de connexion. Vérifie ton réseau et réessaie.");
    }
    setEnvoi(false);
  };

  return (
    <section className="mt-10">
      <h2 className="font-titre text-3xl font-bold leading-tight">Voilà ton audit, prêt.</h2>
      <p className="mt-3 text-lg leading-relaxed">
        Tes {nb} prélèvement{nb > 1 ? "s sont repérés et classés" : " est repéré"}. Il reste à voir chaque montant et à savoir
        comment résilier.
      </p>

      <p className="mt-6 text-lg leading-relaxed">
        Ces prélèvements te coûtent <strong>{euros(total)} € par an</strong>. Fantômes coûte {PRIX} €, une seule fois :
        environ {part} % de ce chiffre.
      </p>

      <div className="mt-6 border-2 border-encre p-5">
        <p className="font-titre text-4xl font-bold">{PRIX} € <span className="text-xl">une seule fois</span></p>
        <p className="mt-1 text-encre/80">Soit 5 centimes par jour sur un an. Aucun abonnement.</p>
      </div>

      <div className="mt-4 border-2 border-braise p-5">
        <p className="font-titre text-xl font-bold">Satisfait ou remboursé, 14 jours.</p>
        <p className="mt-2 leading-relaxed">
          Écris à {EMAIL_CONTACT} dans les 14 jours. Si l'audit ne t'a pas fait découvrir au moins un abonnement que tu
          ne connaissais pas, tu es remboursé sous 7 jours, sans discussion.
        </p>
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={accord}
          onChange={(e) => setAccord(e.target.checked)}
          className="mt-1 h-6 w-6 shrink-0 accent-braise"
        />
        <span className="leading-relaxed">
          Je veux accéder à l'audit tout de suite après le paiement, et je reconnais perdre mon droit de rétractation de
          14 jours dès qu'il s'affiche. La garantie satisfait ou remboursé reste valable.{" "}
          <Link href="/legal/cgv" className="underline">Conditions de vente</Link>
        </span>
      </label>

      <button
        onClick={payer}
        disabled={!accord || envoi}
        className="mt-4 min-h-14 w-full rounded-lg bg-braise px-6 py-4 text-lg font-bold text-creme disabled:cursor-not-allowed disabled:opacity-50"
      >
        {envoi ? "Ouverture du paiement…" : `Payer ${PRIX} € et débloquer`}
      </button>
      <p className="mt-2 text-sm text-encre/70">
        Paiement sécurisé par Stripe. Paiement unique : rien à résilier ensuite.
      </p>
      {message && <p role="alert" className="mt-3 border-l-4 border-braise pl-3 font-bold">{message}</p>}
      {modeTest && (
        <button onClick={onTest} className="mt-4 py-2 text-sm font-bold underline">Voir la version débloquée (mode test)</button>
      )}

      <h2 className="mt-12 font-titre text-2xl font-bold">Questions fréquentes</h2>
      <div className="mt-4 divide-y divide-encre/20 border-y border-encre/20">
        {faq.map((f) => (
          <details key={f.q} className="py-4">
            <summary className="cursor-pointer font-bold">{f.q}</summary>
            <p className="mt-2 leading-relaxed">{f.r}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
