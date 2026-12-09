import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, lettre } from "@/lib/guides";
import { Appel } from "../appel";
import { Copier } from "../copier";

const trouver = (slug: string) => guides.find((g) => g.slug === slug);

export function generateStaticParams() {
  return guides.map((g) => ({ service: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const g = trouver((await params).service);
  if (!g) return {};
  const titre = `Comment résilier ${g.marque} : les étapes, simplement (2026)`;
  const description = `Résilier ${g.marque} en ${g.etapes.length} étapes, sans te faire piéger par les écrans de rétention. Guide gratuit, vérifié.`;
  return {
    title: titre,
    description,
    alternates: { canonical: `/resilier/${g.slug}` },
    openGraph: { title: titre, description, locale: "fr_FR", type: "article" },
  };
}

export default async function PageGuide({ params }: { params: Promise<{ service: string }> }) {
  const g = trouver((await params).service);
  if (!g) notFound();
  const modele = lettre(g.marque);

  return (
    <main className="mx-auto max-w-2xl px-5 pb-8 pt-10">
      <Link href="/resilier" className="text-sm underline">Tous les guides</Link>
      <h1 className="mt-4 font-titre text-4xl font-bold leading-tight">Comment résilier {g.marque}</h1>
      <p className="mt-4 text-lg leading-relaxed">
        {g.etapes.length} étape{g.etapes.length > 1 ? "s" : ""}, quelques minutes. Fais-le depuis le compte qui paie
        l'abonnement.
      </p>

      <ol className="mt-8 space-y-4">
        {g.etapes.map((e, i) => (
          <li key={e} className="flex gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-encre font-bold text-creme">{i + 1}</span>
            <span className="pt-1 text-lg leading-relaxed">{e}</span>
          </li>
        ))}
      </ol>

      {g.note && (
        <div className="mt-8 border-l-4 border-encre pl-4">
          <h2 className="font-titre text-xl font-bold">Bon à savoir</h2>
          <p className="mt-1 leading-relaxed">{g.note}</p>
        </div>
      )}

      {g.lettre && (
        <section className="mt-10">
          <h2 className="font-titre text-2xl font-bold">Si ça bloque : la lettre recommandée</h2>
          <p className="mt-2 leading-relaxed">
            Remplace ce qui est entre crochets, imprime, signe et envoie en recommandé avec accusé de réception.
          </p>
          <pre className="mt-4 whitespace-pre-wrap rounded bg-encre/5 p-4 text-sm">{modele}</pre>
          <Copier texte={modele} />
        </section>
      )}

      <p className="mt-8 text-sm text-encre/70">
        Les écrans des services changent de temps en temps. Si un intitulé ne correspond plus, cherche « abonnement » ou
        « résilier » dans ton compte.{g.source ? ` Source : aide officielle (${g.source}).` : ""}
      </p>

      <Appel />
    </main>
  );
}
