import Link from "next/link";

function Fantome() {
  return (
    <svg viewBox="0 0 64 72" className="h-16 w-14" aria-hidden="true">
      <path d="M32 4C17 4 8 15 8 30v38l8-7 8 7 8-7 8 7 8-7 8 7V30C56 15 47 4 32 4Z" fill="#17203A" />
      <circle cx="23" cy="30" r="4" fill="#F6F1E7" />
      <circle cx="41" cy="30" r="4" fill="#F6F1E7" />
    </svg>
  );
}

const benefices = [
  { titre: "Tout est repéré", texte: "Dépose ton relevé : les prélèvements qui reviennent chaque mois ou chaque année sont retrouvés pour toi." },
  { titre: "Classé par ce que ça te coûte par an", texte: "9 € par mois, ça ne se voit pas. 108 € par an, si. La liste commence par les plus chers." },
  { titre: "La lettre est déjà écrite", texte: "Pour chaque abonnement, une lettre de résiliation prête à envoyer. Tu n'as rien à rédiger." },
];

export default function Accueil() {
  return (
    <main className="mx-auto max-w-2xl px-5 pb-8 pt-10 md:pt-16">
      <Fantome />
      <h1 className="mt-6 font-titre text-4xl font-bold leading-tight md:text-5xl">
        Tu paies peut-être des abonnements que tu n'utilises plus.
      </h1>
      <p className="mt-5 text-lg leading-relaxed">
        Un essai jamais résilié, un service remplacé, une option activée une seule fois. Chaque prélèvement
        est trop petit pour se remarquer, et pourtant ils tournent des années.
      </p>

      <div className="mt-8 inline-block -rotate-2 border-2 border-braise px-4 py-3 font-titre text-2xl font-bold text-braise">
        9 € par mois = 108 € par an
      </div>

      <Link
        href="/commencer"
        className="mt-8 hidden w-full items-center justify-center rounded-lg bg-braise px-6 py-4 text-lg font-bold text-creme md:inline-flex md:w-auto"
      >
        Commencer, c'est gratuit
      </Link>

      <ul className="mt-14 space-y-8">
        {benefices.map((b) => (
          <li key={b.titre} className="border-l-4 border-encre pl-4">
            <h2 className="font-titre text-xl font-bold">{b.titre}</h2>
            <p className="mt-1 leading-relaxed">{b.texte}</p>
          </li>
        ))}
      </ul>

      <div className="fixed inset-x-0 bottom-0 border-t border-encre/15 bg-creme p-4 md:hidden">
        <Link
          href="/commencer"
          className="flex w-full items-center justify-center rounded-lg bg-braise px-6 py-4 text-lg font-bold text-creme"
        >
          Commencer, c'est gratuit
        </Link>
      </div>
    </main>
  );
}
