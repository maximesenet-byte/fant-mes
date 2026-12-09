import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/lib/guides";
import { Appel } from "./appel";

export const metadata: Metadata = {
  title: "Résilier un abonnement : les guides, service par service",
  description:
    "Netflix, Amazon Prime, Basic-Fit, Deezer, ChatGPT, Canal+… Les étapes exactes pour résilier chaque abonnement, et une lettre prête quand il en faut une.",
  alternates: { canonical: "/resilier" },
};

export default function Guides() {
  return (
    <main className="mx-auto max-w-2xl px-5 pb-8 pt-10">
      <h1 className="font-titre text-4xl font-bold leading-tight">Résilier un abonnement, service par service.</h1>
      <p className="mt-4 text-lg leading-relaxed">
        Les étapes exactes, sans les détours des écrans « êtes-vous sûr ? ». Choisis ton service.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {guides.map((g) => (
          <li key={g.slug}>
            <Link
              href={`/resilier/${g.slug}`}
              className="flex min-h-14 items-center rounded-lg border-2 border-encre px-5 py-3 text-lg font-bold hover:bg-encre hover:text-creme"
            >
              {g.marque}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 leading-relaxed">
        Ton service n'est pas dans la liste ?{" "}
        <Link href="/lettre-resiliation" className="font-bold underline">Le modèle de lettre de résiliation</Link> marche
        pour tous les abonnements.
      </p>
      <Appel />
    </main>
  );
}
