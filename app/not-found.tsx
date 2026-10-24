import Link from "next/link";

export default function NonTrouvee() {
  return (
    <main className="mx-auto max-w-2xl px-5 pt-16">
      <h1 className="font-titre text-3xl font-bold">Cette page n'existe pas.</h1>
      <p className="mt-4 text-lg">Le lien est peut-être ancien ou mal copié.</p>
      <Link href="/" className="mt-8 inline-block rounded-lg bg-braise px-6 py-4 font-bold text-creme">
        Revenir à l'accueil
      </Link>
    </main>
  );
}
