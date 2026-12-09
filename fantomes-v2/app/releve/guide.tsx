"use client";

import { useState } from "react";
import { guidePour, lettre } from "@/lib/guides";

export function Guide({ nom }: { nom: string }) {
  const g = guidePour(nom);
  const libelle = g.marque || nom;
  const [copie, setCopie] = useState(false);
  const copier = async () => {
    try {
      await navigator.clipboard.writeText(lettre(libelle));
      setCopie(true);
    } catch {
      setCopie(false);
    }
  };
  return (
    <div className="mt-3 border-t border-encre/20 pt-3">
      <p className="font-bold">{g.titre}</p>
      <ol className="mt-1 list-decimal space-y-1 pl-5">
        {g.etapes.map((e) => <li key={e}>{e}</li>)}
      </ol>
      {g.note && <p className="mt-2 text-sm text-encre/70">{g.note}</p>}
      {g.lettre && (
        <details className="mt-3">
          <summary className="cursor-pointer font-bold underline">Modèle de lettre recommandée</summary>
          <pre className="mt-2 whitespace-pre-wrap rounded bg-encre/5 p-3 text-sm">{lettre(libelle)}</pre>
          <button onClick={copier} className="mt-2 font-bold underline">{copie ? "Lettre copiée" : "Copier la lettre"}</button>
        </details>
      )}
    </div>
  );
}
