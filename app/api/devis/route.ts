import { lireDemande, verifierDemande } from "@/lib/devis";
import { familles } from "@/lib/services";

export async function POST(req: Request) {
  let corps: unknown;
  try {
    corps = await req.json();
  } catch {
    corps = null;
  }
  if (!corps || typeof corps !== "object") {
    return Response.json({ message: "Demande illisible." }, { status: 400 });
  }
  const source = corps as Record<string, unknown>;

  // Champ caché que seuls les robots remplissent.
  if (source.site_web) return Response.json({ ok: true });

  const d = lireDemande(source);
  const erreurs = verifierDemande(d);
  if (Object.keys(erreurs).length > 0) return Response.json({ erreurs }, { status: 422 });

  const { RESEND_API_KEY, DEVIS_FROM, DEVIS_TO } = process.env;
  if (!RESEND_API_KEY || !DEVIS_FROM || !DEVIS_TO) {
    return Response.json(
      { message: "L'envoi des demandes n'est pas encore activé. Votre message n'a pas été transmis." },
      { status: 503 },
    );
  }

  const service = familles.find((f) => f.slug === d.service)?.nom ?? "Non précisé";
  const envoi = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: DEVIS_FROM,
      to: [DEVIS_TO],
      ...(d.email ? { reply_to: d.email } : {}),
      subject: `Demande de devis : ${service}`,
      text: [
        `Nom : ${d.nom}`,
        `Organisation : ${d.organisation || "-"}`,
        `E-mail : ${d.email || "-"}`,
        `Téléphone : ${d.telephone || "-"}`,
        `Service : ${service}`,
        `Ville : ${d.ville || "-"}`,
        "",
        d.message,
      ].join("\n"),
    }),
  }).catch(() => null);

  if (!envoi?.ok) {
    console.error("Envoi du devis impossible", envoi?.status);
    return Response.json({ message: "L'envoi a échoué. Réessayez dans quelques minutes." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
