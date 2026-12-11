import { home } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Container, HeadlineText } from "@/components/ui/primitives";

export function StepCard({ step }: { step: { number: string; title: string; body: string } }) {
  return (
    <li className="flex flex-col gap-3.5 rounded-card border border-line p-8">
      <span aria-hidden="true" className="text-stroke-gold font-display text-[44px] leading-none font-black [--stroke:1.2px]">
        {step.number}
      </span>
      <h3 className="font-display text-xl font-extrabold">
        <span className="sr-only">Étape {step.number} : </span>
        {step.title}
      </h3>
      <p className="text-[15px] leading-[1.6] text-text-muted">{step.body}</p>
    </li>
  );
}

/** "Réserver, en trois étapes." — on the home page and the Tarifs page. */
export function BookingSteps({ id = "reserver" }: { id?: string }) {
  const { booking } = home;
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <Container className="flex flex-col gap-12 pt-[72px] pb-[72px] md:pt-[120px] md:pb-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id={`${id}-title`} className="font-display text-[40px] leading-[1.02] font-black sm:text-[56px]">
            <HeadlineText value={booking.title} />
          </h2>
          <ButtonLink href={booking.button.href}>{booking.button.label}</ButtonLink>
        </div>
        <ol className="grid gap-5 lg:grid-cols-3">
          {booking.steps.map((step) => (
            <StepCard key={step.number} step={step} />
          ))}
        </ol>
      </Container>
    </section>
  );
}
