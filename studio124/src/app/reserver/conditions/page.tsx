import type { Metadata } from "next";
import { bookingCopy } from "@/content/booking";
import { site } from "@/content/site";
import { PageHero } from "@/components/page/PageHero";
import { Container } from "@/components/ui/primitives";
import { Footer } from "@/components/layout/Footer";
import { formatEuros, rules, technician } from "@/lib/booking/catalog";

const copy = bookingCopy.conditions;

export const metadata: Metadata = {
  title: "Conditions générales de réservation | Studio 124",
  description: "Comment réserver le Studio 124 : demande, validation, paiement par virement et règles du studio.",
  alternates: { canonical: "/reserver/conditions" },
};

/**
 * Booking terms. Mirrors the working draft on booking.studio124.be plus the rules from the Tarifs page.
 * Clauses marked [À VALIDER] must be confirmed by the studio before going live.
 */
const sections = [
  {
    title: "1. Le studio",
    body: [
      `${site.name} est exploité par le Centre européen et international de Communication et de Relation publique — C.E.I.C.R.P ASBL, BCE 0435.720.436, ${site.address.street}, ${site.address.city}, Belgique. Contact : ${site.email}, ${site.phone.display}.`,
      "Numéro de TVA ou régime applicable : [À VALIDER].",
    ],
  },
  {
    title: "2. Demande de réservation",
    body: [
      "Vous envoyez une demande en ligne avec votre projet, vos références visuelles et vos coordonnées. Vous recevez une référence (par exemple S124-0042) et un lien de suivi par e-mail.",
      "L'envoi d'une demande ne garantit pas à lui seul le créneau : le studio examine chaque projet avant de le valider.",
      "Les montants affichés pendant la demande sont indicatifs. Le montant est calculé et enregistré côté serveur, puis confirmé par le studio après examen du projet. Le montage vidéo fait l'objet d'un devis séparé.",
    ],
  },
  {
    title: "3. Validation et paiement",
    body: [
      `Après validation, vous recevez par e-mail les instructions de paiement par virement bancaire, avec une communication structurée. Le paiement est attendu dans les ${rules.paymentDueHours} heures ; sans paiement dans ce délai, le créneau est libéré.`,
      "La réservation est confirmée par e-mail dès que le paiement est vérifié. Aucun paiement en ligne n'est effectué directement sur ce site.",
    ],
  },
  {
    title: "4. Tarifs et suppléments",
    body: [
      "Les tarifs horaires sont ceux affichés lors de la demande. Éclairages, fonds et loge sont inclus ; le staff vous aide à installer le matériel et à changer les fonds.",
      `${technician.name} : ${formatEuros(technician.hourlyRate)} par heure de session.`,
      `Session commençant dans les ${rules.rushWindowHours} heures suivant la demande : supplément de ${formatEuros(rules.rushFee)} au total.`,
    ],
  },
  {
    title: "5. Règles du studio",
    body: [
      "Tout dépassement de l'horaire réservé sera facturé comme une heure supplémentaire.",
      "Toute réservation confirmée est ferme et définitive.",
      "Pour toute réservation entre 20 h et 8 h, la demande doit être faite au moins 24 h à l'avance.",
      "En cas de dégradation ou de casse, le studio peut facturer la réparation ou le remplacement du matériel.",
      "Merci d'arriver 15 minutes avant le début de la séance. Accueil uniquement sur rendez-vous. Pas de photos d'identité ni de passeport.",
    ],
  },
  {
    title: "6. Annulation, modification et retard",
    body: ["La politique d'annulation, de remboursement, de modification et de retard : [À VALIDER]."],
  },
  {
    title: "7. Données personnelles",
    body: [
      "Les données de la demande (nom, e-mail, téléphone, projet) servent uniquement à traiter la réservation et à la facturer. Elles ne sont pas transmises à des tiers. Pour y accéder ou les faire supprimer : " +
        site.email +
        ". Durée de conservation : [À VALIDER].",
    ],
  },
];

export default function ConditionsPage() {
  return (
    <>
      <main>
        <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
        <Container className="pb-24">
          <div className="flex max-w-[760px] flex-col gap-10">
            <p className="rounded-input border border-gold/50 bg-gold/[0.06] px-5 py-4 text-sm leading-[1.55] text-gold">
              {copy.draftNotice}
            </p>
            {sections.map((section) => (
              <section key={section.title} className="flex flex-col gap-3">
                <h2 className="font-display text-xl font-extrabold">{section.title}</h2>
                {section.body.map((para) => (
                  <p key={para} className="leading-[1.65] text-text">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
