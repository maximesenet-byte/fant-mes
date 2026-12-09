"use client";

import { useState } from "react";

export function Copier({ texte }: { texte: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texte);
          setOk(true);
        } catch {
          setOk(false);
        }
      }}
      className="mt-2 font-bold underline"
    >
      {ok ? "Lettre copiée" : "Copier la lettre"}
    </button>
  );
}
