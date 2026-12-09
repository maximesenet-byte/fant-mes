import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ADRESSE_EDITEUR,
  EMAIL_CONTACT,
  NOM_EDITEUR,
  NOM_MEDIATEUR,
  PRIX,
  SIRET,
  SITE_MEDIATEUR,
} from "@/lib/config";

type Section = { titre?: string; paragraphes: string[] };
type PageLegale = { titre: string; sections: Section[] };

const MAJ = "Dernière mise à jour : 9 décembre 2026.";

const pages: Record<string, PageLegale> = {
  "mentions-legales": {
    titre: "Mentions légales",
    sections: [
      {
        titre: "Éditeur",
        paragraphes: [
          `${NOM_EDITEUR}, entrepreneur individuel (micro-entreprise).`,
          `Adresse : ${ADRESSE_EDITEUR}`,
          `SIRET : ${SIRET}`,
          `Contact : ${EMAIL_CONTACT}`,
          `Directeur de la publication : ${NOM_EDITEUR}.`,
        ],
      },
      {
        titre: "Hébergeur",
        paragraphes: ["Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis."],
      },
      { paragraphes: [MAJ] },
    ],
  },
  cgv: {
    titre: "Conditions générales de vente",
    sections: [
      {
        titre: "1. Qui vend quoi",
        paragraphes: [
          `Ces conditions s'appliquent à l'achat de l'audit Fantômes, un service numérique fourni en ligne par ${NOM_EDITEUR} (voir les mentions légales). Payer vaut acceptation de ces conditions.`,
        ],
      },
      {
        titre: "2. Le service",
        paragraphes: [
          "Fantômes analyse un export CSV de ton compte bancaire, directement dans ton navigateur, et repère les prélèvements qui reviennent chaque mois avec un montant stable.",
          "L'aperçu est gratuit. L'audit complet, payant, débloque tous les montants, la liste classée par coût annuel, et pour chaque abonnement la démarche pour le résilier, avec un modèle de lettre quand c'est utile.",
          "Fantômes ne résilie rien à ta place et n'accède jamais à ton compte bancaire. La détection dépend du contenu de ton fichier : un prélèvement peut manquer ou être mal nommé. Vérifie chaque ligne avant de résilier.",
        ],
      },
      {
        titre: "3. Prix et paiement",
        paragraphes: [
          `L'audit complet coûte ${PRIX} € TTC, en paiement unique, sans abonnement. TVA non applicable, article 293 B du Code général des impôts.`,
          "Le paiement se fait par carte via Stripe. Fantômes n'a jamais accès à tes numéros de carte. L'audit est débloqué dès que Stripe confirme le paiement.",
        ],
      },
      {
        titre: "4. Droit de rétractation",
        paragraphes: [
          "L'audit est fourni immédiatement après le paiement. Avant de payer, tu demandes expressément cet accès immédiat et tu reconnais perdre ton droit de rétractation, en cochant la case prévue à cet effet (article L221-28 du Code de la consommation). Cette demande est rappelée sur la page de paiement.",
          "Cela ne change rien à la garantie satisfait ou remboursé ci-dessous.",
        ],
      },
      {
        titre: "5. Garantie satisfait ou remboursé, 14 jours",
        paragraphes: [
          `Si l'audit ne t'a pas fait découvrir au moins un abonnement que tu ne connaissais pas, écris à ${EMAIL_CONTACT} dans les 14 jours suivant ton achat, sur simple déclaration. Le remboursement est fait sous 7 jours, sur le moyen de paiement utilisé.`,
        ],
      },
      {
        titre: "6. Garantie légale de conformité",
        paragraphes: [
          "Le service bénéficie de la garantie légale de conformité des contenus et services numériques (articles L224-25-12 et suivants du Code de la consommation). En cas de problème, écris-nous : on corrige ou on rembourse.",
        ],
      },
      {
        titre: "7. Responsabilité",
        paragraphes: [
          "Fantômes est une aide pour repérer et résilier des abonnements, pas un conseil financier. Les conditions de résiliation (engagement, préavis, frais) sont fixées par chaque service et peuvent changer : en cas de doute, ton contrat fait foi.",
        ],
      },
      {
        titre: "8. Données personnelles",
        paragraphes: ["Tout est expliqué dans la politique de confidentialité."],
      },
      {
        titre: "9. Réclamation et médiation",
        paragraphes: [
          `Pour toute réclamation, écris d'abord à ${EMAIL_CONTACT}. Si aucune solution n'est trouvée, tu peux saisir gratuitement le médiateur de la consommation : ${NOM_MEDIATEUR} (${SITE_MEDIATEUR}).`,
          "Ces conditions sont soumises au droit français.",
        ],
      },
      { paragraphes: [MAJ] },
    ],
  },
  confidentialite: {
    titre: "Politique de confidentialité",
    sections: [
      {
        titre: "En bref",
        paragraphes: [
          "Ton relevé bancaire n'est jamais envoyé sur un serveur. Il est lu dans ton navigateur, et seul le résultat (la liste des abonnements repérés) est gardé sur ton appareil. Pas de publicité, pas de revente de données.",
        ],
      },
      {
        titre: "Responsable du traitement",
        paragraphes: [`${NOM_EDITEUR}, joignable à ${EMAIL_CONTACT}.`],
      },
      {
        titre: "Ton relevé et ton audit",
        paragraphes: [
          "Le fichier que tu déposes est analysé uniquement dans ton navigateur. Ni le fichier ni ses opérations ne sont transmis à Fantômes ou à qui que ce soit.",
          "La liste des abonnements repérés, les cases que tu coches et la référence de ton paiement sont gardées dans le stockage local de ton navigateur, pour que tu retrouves ton audit. Tu peux tout effacer avec le bouton « Effacer mes données », ou en effaçant les données du site dans ton navigateur.",
        ],
      },
      {
        titre: "Le paiement",
        paragraphes: [
          "Le paiement est traité par Stripe, qui collecte ton adresse email et ton moyen de paiement selon sa propre politique de confidentialité. Fantômes reçoit de Stripe ton adresse email, le montant, la date et le statut du paiement, et les conserve pendant la durée exigée pour la comptabilité (jusqu'à 10 ans). Base légale : l'exécution du contrat et nos obligations légales.",
        ],
      },
      {
        titre: "Hébergement et mesure d'audience",
        paragraphes: [
          "Le site est hébergé par Vercel, qui enregistre des journaux techniques (comme l'adresse IP et la page demandée) pour la sécurité et le bon fonctionnement du service, pendant une courte durée. Vercel étant situé aux États-Unis, ces transferts sont encadrés par les garanties prévues par le RGPD.",
          "La fréquentation est mesurée avec Vercel Web Analytics, sans cookie, à partir de données agrégées qui ne permettent pas de t'identifier.",
        ],
      },
      {
        titre: "Si tu nous écris",
        paragraphes: [
          "On garde ton message le temps de traiter ta demande, puis jusqu'à 3 ans pour pouvoir assurer le suivi, notamment de la garantie.",
        ],
      },
      {
        titre: "Cookies",
        paragraphes: [
          "Fantômes ne dépose aucun cookie publicitaire ni de suivi. La page de paiement de Stripe, sur son propre site, utilise les cookies nécessaires au paiement et à la lutte contre la fraude.",
        ],
      },
      {
        titre: "Tes droits",
        paragraphes: [
          `Tu peux demander l'accès, la rectification, l'effacement, la limitation ou la portabilité de tes données, ou t'opposer à leur traitement, en écrivant à ${EMAIL_CONTACT}. Si tu estimes que tes droits ne sont pas respectés, tu peux saisir la CNIL (cnil.fr).`,
        ],
      },
      { paragraphes: [MAJ] },
    ],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const p = pages[(await params).page];
  return p ? { title: `${p.titre} | Fantômes` } : {};
}

export default async function PageLegaleVue({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const contenu = pages[page];
  if (!contenu) notFound();
  return (
    <main className="mx-auto max-w-2xl px-5 pt-12">
      <h1 className="font-titre text-3xl font-bold">{contenu.titre}</h1>
      <div className="mt-6 space-y-8 leading-relaxed">
        {contenu.sections.map((s, i) => (
          <section key={s.titre ?? i}>
            {s.titre && <h2 className="font-titre text-xl font-bold">{s.titre}</h2>}
            <div className="mt-2 space-y-2">
              {s.paragraphes.map((p) => <p key={p}>{p}</p>)}
            </div>
          </section>
        ))}
      </div>
      <Link href="/" className="mt-8 inline-block font-bold underline">Revenir à l'accueil</Link>
    </main>
  );
}

export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }));
}
