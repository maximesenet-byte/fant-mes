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
    q: "À quoi sert exactement ce que je paie ?",
    r: "À débloquer tous les montants, la liste complète classée par coût annuel, et pour chaque ligne la démarche pour résilier, avec une lettre prête quand le service l'exige.",
  },
];

export function Paywall({ total, nb, modeTest, onTest }: { total: number; nb: number; modeTest: boolean; onTest: () => void }) {
  const part = Math.max(1, Math.round((PRIX / total) * 100));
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

      <button
        disabled
        className="mt-6 min-h-14 w-full cursor-not-allowed rounded-lg bg-braise px-6 py-4 text-lg font-bold text-creme opacity-60"
      >
        Payer {PRIX} €
      </button>
      <p className="mt-2 text-sm text-encre/70">
        Paiement unique : aucun abonnement, rien à résilier. Le paiement ouvre très bientôt.
      </p>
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
