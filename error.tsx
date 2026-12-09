"use client";

import Link from "next/link";

export default function Erreur({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-2xl px-5 pt-16">
      <h1 className="font-titre text-3xl font-bold">Quelque chose s'est mal passé.</h1>
      <p className="mt-4 text-lg">Ce n'est pas de ton fait. Réessaie, ou reviens à l'accueil.</p>
      <div className="mt-8 flex gap-4">
        <button onClick={reset} className="rounded-lg bg-braise px-6 py-4 font-bold text-creme">Réessayer</button>
        <Link href="/" className="px-2 py-4 font-bold underline">Accueil</Link>
      </div>
    </main>
  );
}
