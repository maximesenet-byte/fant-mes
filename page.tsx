"use client";

import Link from "next/link";
import { useState } from "react";

type Option = { label: string; value: number };
type Question = { court: string; titre: string; aide: string; options: Option[] };

const questions: Question[] = [
  {
    court: "Prélèvements récurrents",
    titre: "Combien de prélèvements récurrents penses-tu avoir ?",
    aide: "Streaming, musique, sport, applis, options de téléphone, assurances…",
    options: [
      { label: "1 à 3", value: 2 },
      { label: "4 à 7", value: 5 },
      { label: "8 à 12", value: 10 },
      { label: "Plus de 12", value: 15 },
    ],
  },
  {
    court: "Presque plus utilisés",
    titre: "Combien n'utilises-tu presque plus ?",
    aide: "Pense à l'essai jamais résilié, au service remplacé, à l'option testée une fois.",
    options: [
      { label: "Un seul", value: 1 },
      { label: "Deux ou trois", value: 2 },
      { label: "Quatre ou plus", value: 4 },
      { label: "Aucune idée", value: 2 },
    ],
  },
  {
    court: "Prix moyen",
    titre: "Combien coûte un abonnement comme ceux-là, par mois ?",
    aide: "Un ordre de grandeur suffit.",
    options: [
      { label: "Moins de 5 €", value: 4 },
      { label: "Entre 5 et 10 €", value: 8 },
      { label: "Entre 10 et 15 €", value: 12 },
      { label: "Plus de 15 €", value: 18 },
    ],
  },
];

const euros = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 0 });

export default function Commencer() {
  const [etape, setEtape] = useState(0);
  const [reponses, setReponses] = useState<Option[]>([]);

  const choisir = (option: Option) => {
    setReponses([...reponses.slice(0, etape), option]);
    setEtape(etape + 1);
  };

  const retour = () => setEtape(etape - 1);

  if (etape < questions.length) {
    const q = questions[etape];
    const pourcent = (etape / questions.length) * 100;
    return (
      <main className="mx-auto max-w-2xl px-5 pb-8 pt-8">
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={questions.length}
          aria-valuenow={etape}
          aria-label={`Question ${etape + 1} sur ${questions.length}`}
          className="h-2 w-full overflow-hidden rounded-full bg-encre/15"
        >
          <div className="h-full bg-braise transition-all" style={{ width: `${pourcent + 100 / questions.length / 2}%` }} />
        </div>
        <p className="mt-3 text-sm text-encre/70">Question {etape + 1} sur {questions.length}</p>
        <h1 className="mt-6 font-titre text-3xl font-bold leading-tight">{q.titre}</h1>
        <p className="mt-3 text-encre/80">{q.aide}</p>
        <div className="mt-8 space-y-3">
          {q.options.map((o) => (
            <button
              key={o.label}
              onClick={() => choisir(o)}
              className="min-h-14 w-full rounded-lg border-2 border-encre bg-creme px-5 py-4 text-left text-lg font-bold active:bg-braise active:text-creme"
            >
              {o.label}
            </button>
          ))}
        </div>
        {etape > 0 && (
          <button onClick={retour} className="mt-6 py-3 font-bold underline">Revenir à la question précédente</button>
        )}
      </main>
    );
  }

  const [, fantomes, prix] = reponses;
  const parAn = fantomes.value * prix.value * 12;

  return (
    <main className="mx-auto max-w-2xl px-5 pb-8 pt-10">
      <h1 className="font-titre text-3xl font-bold leading-tight">Voilà ce que ça te coûte, en silence.</h1>
      <p className="mt-6 font-titre text-6xl font-bold text-braise">{euros(parAn)} €</p>
      <p className="mt-1 text-lg">par an, soit {euros(parAn / 12)} € chaque mois, d'après tes réponses.</p>

      <ul className="mt-8 space-y-2 border-l-4 border-encre pl-4">
        {questions.map((q, i) => (
          <li key={q.court}>
            <span className="text-encre/70">{q.court} : </span>
            <span className="font-bold">{reponses[i].label}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-encre/70">
        C'est une estimation. La liste exacte, avec les vrais montants, vient de ton relevé bancaire.
      </p>

      <h2 className="mt-10 font-titre text-2xl font-bold">Ce que Fantômes change</h2>
      <p className="mt-3 text-lg leading-relaxed">
        Tu déposes ton relevé. Fantômes retrouve les prélèvements qui reviennent, les classe du plus cher au moins
        cher sur l'année, et écrit pour chacun la lettre de résiliation. Tu n'as plus qu'à envoyer.
      </p>

      <div className="mt-8 rounded-lg border-2 border-braise p-4">
        <p className="font-bold">Prochaine étape : déposer ton relevé.</p>
        <p className="mt-1">Elle ouvre très bientôt. Cette version te montre déjà le chiffre.</p>
      </div>
      <Link href="/" className="mt-6 inline-block py-3 font-bold underline">Revenir à l'accueil</Link>
    </main>
  );
}
