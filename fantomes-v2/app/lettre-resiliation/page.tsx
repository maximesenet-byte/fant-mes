import type { Metadata } from "next";
import Link from "next/link";
import { lettre } from "@/lib/guides";
import { Appel } from "../resilier/appel";
import { Copier } from "../resilier/copier";

export const metadata: Metadata = {
  title: "Lettre de résiliation d'abonnement : modèle gratuit à copier (2026)",
  description:
    "Un modèle de lettre de résiliation simple, à copier et compléter, pour tout abonnement : salle de sport, streaming, box, assurance. Avec les règles à connaître.",
  alternates: { canonical: "/lettre-resiliation" },
};

const modele = lettre("[nom de l'abonnement]");

export default function LettreResiliation() {
  return (
    <main className="mx-auto max-w-2xl px-5 pb-8 pt-10">
      <h1 className="font-titre text-4xl font-bold leading-tight">Lettre de résiliation : le modèle à copier.</h1>
      <p className="mt-4 text-lg leading-relaxed">
        Il marche pour n'importe quel abonnement. Remplace ce qui est entre crochets, signe, et envoie en recommandé avec
        accusé de réception : c'est ta preuve de date.
      </p>

      <pre className="mt-8 whitespace-pre-wrap rounded bg-encre/5 p-4 text-sm">{modele}</pre>
      <Copier texte={modele} />

      <h2 className="mt-12 font-titre text-2xl font-bold">Avant d'envoyer, vérifie trois choses</h2>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-lg leading-relaxed">
        <li>
          <strong>Peut-être que tu n'as pas besoin de lettre.</strong> Si tu t'es abonné en ligne, le service doit te
          laisser résilier en ligne, en quelques clics (loi du 16 août 2022).{" "}
          <Link href="/resilier" className="underline">Vois si ton service a un guide</Link>.
        </li>
        <li>
          <strong>Ta date d'engagement.</strong> Beaucoup de salles de sport et d'offres TV t'engagent 12 ou 24 mois. Elle
          est sur ton contrat ou dans ton espace client.
        </li>
        <li>
          <strong>Le préavis.</strong> Certains services demandent quelques semaines avant le prochain prélèvement :
          envoie la lettre tôt.
        </li>
      </ol>

      <Appel />
    </main>
  );
}
