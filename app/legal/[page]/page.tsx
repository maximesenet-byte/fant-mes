import Link from "next/link";
import { notFound } from "next/navigation";

const pages: Record<string, { titre: string; corps: string[] }> = {
  "mentions-legales": {
    titre: "Mentions légales",
    corps: [
      "Éditeur : [À COMPLÉTER : nom et prénom ou raison sociale]",
      "SIRET : [À COMPLÉTER]",
      "Adresse : [À COMPLÉTER]",
      "Contact : [À COMPLÉTER : email]",
      "Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.",
    ],
  },
  cgv: {
    titre: "Conditions générales de vente",
    corps: ["[À COMPLÉTER : texte rédigé avant l'ouverture du paiement, avec droit de rétractation et garantie remboursé.]"],
  },
  confidentialite: {
    titre: "Politique de confidentialité",
    corps: ["[À COMPLÉTER : texte rédigé avant l'ouverture du dépôt de relevé, avec durée de conservation et droits d'accès.]"],
  },
};

export default async function PageLegale({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const contenu = pages[page];
  if (!contenu) notFound();
  return (
    <main className="mx-auto max-w-2xl px-5 pt-12">
      <h1 className="font-titre text-3xl font-bold">{contenu.titre}</h1>
      <div className="mt-6 space-y-3 leading-relaxed">
        {contenu.corps.map((ligne) => <p key={ligne}>{ligne}</p>)}
      </div>
      <Link href="/" className="mt-8 inline-block font-bold underline">Revenir à l'accueil</Link>
    </main>
  );
}

export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }));
}
