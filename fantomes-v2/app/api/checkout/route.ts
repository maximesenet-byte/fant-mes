import Stripe from "stripe";
import { PRIX } from "@/lib/config";

export const dynamic = "force-dynamic";

// Crée une page de paiement Stripe et renvoie son adresse.
// La clé STRIPE_SECRET_KEY se colle dans Vercel (Settings > Environment Variables), jamais dans le code.
export async function POST(req: Request) {
  const cle = process.env.STRIPE_SECRET_KEY;
  if (!cle) return Response.json({ erreur: "paiement_ferme" }, { status: 503 });

  let renonciation = false;
  try {
    renonciation = (await req.json())?.renonciation === true;
  } catch {
    /* corps vide */
  }
  if (!renonciation) return Response.json({ erreur: "renonciation_requise" }, { status: 400 });

  const origine = new URL(req.url).origin;
  const stripe = new Stripe(cle);
  const mention =
    "Accès immédiat demandé, avec renonciation au droit de rétractation (article L221-28 du Code de la consommation). Garantie satisfait ou remboursé 14 jours.";

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "fr",
      submit_type: "pay",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "eur",
            unit_amount: PRIX * 100,
            product_data: {
              name: "Audit Fantômes complet",
              description: `Tous les montants, la liste classée par coût annuel et la démarche pour résilier chaque abonnement. ${mention}`,
            },
          },
        },
      ],
      custom_text: { submit: { message: mention } },
      metadata: { renonciation_retractation: "oui", horodatage: new Date().toISOString() },
      success_url: `${origine}/releve?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origine}/releve?annule=1`,
    });
    return Response.json({ url: session.url });
  } catch (e) {
    console.error("Stripe checkout", e);
    return Response.json({ erreur: "stripe" }, { status: 502 });
  }
}
