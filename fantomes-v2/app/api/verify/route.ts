import Stripe from "stripe";

export const dynamic = "force-dynamic";

// Demande à Stripe si cette session de paiement a bien été payée.
export async function GET(req: Request) {
  const cle = process.env.STRIPE_SECRET_KEY;
  if (!cle) return Response.json({ paye: false, erreur: "paiement_ferme" }, { status: 503 });

  const id = new URL(req.url).searchParams.get("session_id") ?? "";
  if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(id)) {
    return Response.json({ paye: false, erreur: "session_invalide" }, { status: 400 });
  }

  try {
    const session = await new Stripe(cle).checkout.sessions.retrieve(id);
    return Response.json({ paye: session.payment_status === "paid" });
  } catch {
    return Response.json({ paye: false, erreur: "session_inconnue" }, { status: 404 });
  }
}
