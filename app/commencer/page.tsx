import Link from "next/link";

export const metadata = { title: "Commencer : Fantômes" };

export default function Commencer() {
  return (
    <main className="mx-auto max-w-2xl px-5 pt-16">
      <h1 className="font-titre text-3xl font-bold">Le test gratuit arrive bientôt.</h1>
      <p className="mt-4 text-lg leading-relaxed">
        Trois questions, puis ton premier chiffre. Cette page est en construction.
      </p>
      <Link href="/" className="mt-8 inline-block font-bold underline">Revenir à l'accueil</Link>
    </main>
  );
}
