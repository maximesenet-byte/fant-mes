import Link from "next/link";

// Encadré qui renvoie vers l'audit, en bas de chaque page de guide.
export function Appel() {
  return (
    <aside className="mt-12 border-2 border-braise p-5">
      <p className="font-titre text-2xl font-bold">Et les abonnements que tu as oubliés ?</p>
      <p className="mt-2 leading-relaxed">
        Un essai jamais résilié, une option prise une fois : ça arrive vite, et ça se paie tous les mois. Dépose ton
        relevé, Fantômes te les montre en deux minutes. Voir la liste est gratuit, et ton relevé reste sur
        ton appareil.
      </p>
      <Link
        href="/commencer"
        className="mt-4 flex min-h-14 w-full items-center justify-center rounded-lg bg-braise px-6 py-4 text-lg font-bold text-creme md:w-auto md:inline-flex"
      >
        Trouver mes abonnements oubliés
      </Link>
    </aside>
  );
}
