import { Download } from "lucide-react";
import { atelierPage } from "@/content/pages";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/primitives";
import { Picture } from "@/components/ui/Picture";
import { FactsList } from "@/components/ui/FactsList";
import { SectionHeading } from "@/components/page/SectionHeading";

/** The four stages of the short film, as numbered photo cards. */
export function Programme() {
  const { steps } = atelierPage;
  return (
    <section aria-labelledby="programme-title" className="bg-bg-deep">
      <Container className="flex flex-col gap-12 py-[72px] md:py-[110px]">
        <SectionHeading id="programme-title" eyebrow={steps.eyebrow} title={steps.title} />
        <ol className="grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {steps.items.map((step, i) => (
            <li key={step.number} className="flex flex-col gap-5">
              <Picture
                image={step.image}
                sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
                tone={i % 2 ? "dark-2" : "dark"}
                className="aspect-[4/5] rounded-card"
              />
              <span aria-hidden="true" className="text-stroke-gold font-display text-[44px] leading-none font-black [--stroke:1.2px]">
                {step.number}
              </span>
              <h3 className="font-display text-[22px] font-extrabold">
                <span className="sr-only">Étape {step.number} : </span>
                {step.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Practical info, the registration form download and the poster. */
export function Registration() {
  const { info } = atelierPage;
  return (
    <section id="inscription" aria-labelledby="inscription-title">
      <Container className="flex flex-wrap items-start gap-14 py-[72px] md:py-[110px] lg:flex-nowrap">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-7">
          <SectionHeading id="inscription-title" eyebrow={info.eyebrow} title={info.title} />
          <p className="text-[17px] leading-[1.65] text-text">{info.body}</p>
          <FactsList facts={info.facts} />
          <div className="flex flex-wrap gap-3.5">
            <a href={info.form.href} className={buttonClasses("primary")} download>
              <Download size={18} strokeWidth={2.2} aria-hidden="true" />
              {info.form.label}
              <span className="sr-only"> (PDF)</span>
            </a>
            <ButtonLink href={info.contact.href} variant="secondary">
              {info.contact.label}
            </ButtonLink>
          </div>
        </div>
        <Picture
          image={info.poster}
          sizes="(min-width: 1024px) 420px, 100vw"
          tone="dark-2"
          className="aspect-[3/4] w-full flex-[1_1_320px] rounded-collage lg:max-w-[420px]"
        />
      </Container>
    </section>
  );
}
