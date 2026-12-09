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
  { titre: "Tu sais exactement comment résilier", texte: "Pour chaque abonnement, les étapes à suivre, et une lettre déjà écrite quand le service en exige une." },
  { titre: "Ton relevé ne quitte pas ton appareil", texte: "L'analyse se fait dans ton navigateur. Ton relevé n'est envoyé à personne, pas même à nous." },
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

      <p className="mt-4 text-encre/80">
        Voir la liste est gratuit. L'audit complet coûte 19 €, une seule fois, satisfait ou remboursé 14 jours.
      </p>

      <ul className="mt-14 space-y-8">
        {benefices.map((b) => (
          <li key={b.titre} className="border-l-4 border-encre pl-4">
            <h2 className="font-titre text-xl font-bold">{b.titre}</h2>
            <p className="mt-1 leading-relaxed">{b.texte}</p>
          </li>
        ))}
      </ul>

      <p className="mt-12 leading-relaxed">
        Tu sais déjà lequel tu veux arrêter ?{" "}
        <Link href="/resilier" className="font-bold underline">Les guides de résiliation, service par service</Link>.
      </p>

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
