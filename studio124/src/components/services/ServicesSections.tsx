import { servicesPage } from "@/content/pages";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Container, Eyebrow, HeadlineText } from "@/components/ui/primitives";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/page/SectionHeading";
import { cx } from "@/lib/cx";

/** "Votre équipe, ou la nôtre." — rent the set vs. full production. */
export function WorkModes() {
  const { modes } = servicesPage;
  return (
    <section aria-labelledby="modes-title">
      <Container className="flex flex-col gap-12 py-[72px] md:py-[100px]">
        <SectionHeading id="modes-title" eyebrow={modes.eyebrow} title={modes.title} />
        <ul className="grid gap-5 md:grid-cols-2">
          {modes.items.map((mode, i) => (
            <li
              key={mode.title}
              className={cx(
                "flex flex-col gap-4 rounded-card border p-8 sm:p-10",
                i === 0 ? "border-line" : "border-gold/60",
              )}
            >
              <span aria-hidden="true" className="text-stroke-gold font-display text-[44px] leading-none font-black [--stroke:1.2px]">
                {i === 0 ? "A" : "B"}
              </span>
              <h3 className="font-display text-2xl font-extrabold">{mode.title}</h3>
              <p className="text-base leading-[1.6] text-text-muted">{mode.body}</p>
              <TextLink href={mode.cta.href} className="mt-auto">
                {mode.cta.label}
              </TextLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** One row per service, photo and text alternating sides on desktop. */
export function Expertises() {
  const { expertises } = servicesPage;
  return (
    <section aria-labelledby="expertises-title" className="border-t border-line">
      <Container className="flex flex-col gap-16 py-[72px] md:gap-24 md:py-[110px]">
        <h2 id="expertises-title" className="font-display text-[40px] leading-[1.02] font-black tracking-[-0.01em] sm:text-[52px]">
          {expertises.title}
        </h2>
        {expertises.items.map((item, i) => (
          <article
            key={item.id}
            id={item.id}
            aria-labelledby={`${item.id}-title`}
            className="grid items-center gap-8 md:grid-cols-2 md:gap-14"
          >
            <Picture
              image={item.image}
              sizes="(min-width: 768px) 50vw, 100vw"
              tone={i % 2 ? "dark-2" : "dark"}
              className={cx("aspect-[4/3] rounded-card", i % 2 === 1 && "md:order-2")}
            />
            <div className="flex flex-col gap-5">
              <span className="text-sm tracking-[0.16em] text-gold">{item.index}</span>
              <h3 id={`${item.id}-title`} className="font-display text-[32px] leading-[1.05] font-black sm:text-[40px] md:text-[32px] lg:text-[40px]">
                {item.title}
              </h3>
              <p className="max-w-[520px] text-[17px] leading-[1.65] text-text">{item.body}</p>
              <ul className="flex flex-wrap gap-2.5" aria-label={`${item.title} : prestations`}>
                {item.points.map((point) => (
                  <li key={point} className="rounded-full border border-line-button px-4 py-2 text-[13px] text-text-muted">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </Container>
    </section>
  );
}

/** Feature on the studio's own interview show. */
export function Divan() {
  const { divan } = servicesPage;
  return (
    <section aria-labelledby="divan-title">
      <Container className="flex flex-wrap items-center gap-14 py-[72px] md:py-[110px] lg:flex-nowrap">
        <Picture
          image={divan.image}
          sizes="(min-width: 1024px) 460px, 100vw"
          tone="dark-2"
          className="aspect-[3/4] w-full flex-[1_1_360px] rounded-frame lg:max-w-[460px]"
        />
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
          <Eyebrow>{divan.eyebrow}</Eyebrow>
          <h2 id="divan-title" className="font-display text-[40px] leading-[1.02] font-black sm:text-[56px]">
            <HeadlineText value={divan.title} />
          </h2>
          <p className="text-[17px] leading-[1.65] text-text">{divan.body}</p>
          <p className="border-l-2 border-gold pl-5 font-serif text-[22px] leading-[1.35] text-nav italic">
            {divan.apply}
          </p>
          <div className="flex flex-wrap gap-3.5">
            <ButtonLink href={divan.primary.href}>{divan.primary.label}</ButtonLink>
            <ButtonLink href={divan.secondary.href} variant="secondary">
              {divan.secondary.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
