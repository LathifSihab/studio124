import { tarifsPage } from "@/content/pages";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { FactsList } from "@/components/ui/FactsList";
import { SectionHeading } from "@/components/page/SectionHeading";
import { cx } from "@/lib/cx";

/** Three price cards + the "sur devis" band. */
export function PriceList() {
  const { prices } = tarifsPage;
  return (
    <section aria-labelledby="prix-title" className="bg-bg-deep">
      <Container className="flex flex-col gap-12 py-[72px] md:py-[110px]">
        <SectionHeading id="prix-title" eyebrow={prices.eyebrow} title={prices.title} />
        <ul className="grid gap-5 lg:grid-cols-3">
          {prices.items.map((item) => (
            <li
              key={item.title}
              className={cx(
                "flex flex-col gap-5 rounded-card border p-8",
                item.featured ? "border-gold bg-gold text-ink" : "border-line",
              )}
            >
              <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span
                  className={cx(
                    "font-display leading-none font-black",
                    item.price.length > 6 ? "text-[32px]" : "text-[56px]",
                    !item.featured && "text-gold",
                  )}
                >
                  {item.price}
                </span>
                <span className={item.featured ? "text-ink/75" : "text-text-muted"}>{item.unit}</span>
              </p>
              <p className={cx("text-[15px] leading-[1.6]", item.featured ? "text-ink/85" : "text-text-muted")}>
                {item.body}
              </p>
              <ButtonLink
                href={item.cta.href}
                variant={item.featured ? "dark-square" : "outline-gold"}
                size="sm"
                className="mt-auto self-start"
              >
                {item.cta.label}
              </ButtonLink>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-card border border-line p-8">
          <div className="flex max-w-[680px] flex-col gap-2">
            <h3 className="font-display text-xl font-extrabold">{prices.quote.title}</h3>
            <p className="text-[15px] leading-[1.6] text-text-muted">{prices.quote.body}</p>
          </div>
          <ButtonLink href={prices.quote.cta.href} variant="secondary" size="sm">
            {prices.quote.cta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

/** Bank transfer details. */
export function Payment() {
  const { payment } = tarifsPage;
  return (
    <section aria-labelledby="paiement-title" className="border-t border-line">
      <Container className="flex flex-wrap items-start gap-14 py-[72px] md:py-[100px] lg:flex-nowrap">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
          <Eyebrow>{payment.eyebrow}</Eyebrow>
          <h2 id="paiement-title" className="font-display text-[36px] leading-[1.05] font-black sm:text-[44px]">
            {payment.title}
          </h2>
          <p className="text-[17px] leading-[1.65] text-text">{payment.body}</p>
        </div>
        <FactsList facts={payment.facts} className="min-w-0 flex-[1_1_440px]" />
      </Container>
    </section>
  );
}

/** Booking rules from the current Tarifs page. */
export function PracticalRules() {
  const { rules } = tarifsPage;
  return (
    <section aria-labelledby="tarifs-regles-title" className="border-t border-line">
      <Container className="flex flex-col gap-12 py-[72px] md:py-[100px]">
        <SectionHeading id="tarifs-regles-title" eyebrow={rules.eyebrow} title={rules.title} />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {rules.items.map((rule) => (
            <li key={rule.title} className="flex flex-col gap-2 border-t border-line pt-5">
              <h3 className="font-display text-lg font-extrabold text-gold">{rule.title}</h3>
              <p className="text-[15px] leading-[1.6] text-text-muted">{rule.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
