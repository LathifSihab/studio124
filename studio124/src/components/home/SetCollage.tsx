import { MapPin } from "lucide-react";
import { home } from "@/content/home";
import { images } from "@/content/images";
import { Container, Eyebrow, HeadlineText } from "@/components/ui/primitives";
import { Picture } from "@/components/ui/Picture";
import { FactsList } from "@/components/ui/FactsList";

/** "Le plateau": photo collage + facts list. */
export function SetCollage() {
  const { plateau } = home;
  return (
    <Container className="flex flex-wrap items-center gap-14 py-[72px] md:pt-[120px] md:pb-[100px] lg:flex-nowrap">
      <div className="grid min-w-0 flex-[1_1_560px] grid-cols-2 gap-4">
        <Picture
          image={images.setTall}
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          className="col-span-2 min-h-[320px] rounded-collage sm:col-span-1 sm:row-span-2 sm:min-h-[460px]"
        />
        <Picture
          image={images.setLoge}
          sizes="(min-width: 1024px) 320px, 50vw"
          tone="dark-2"
          className="h-[180px] rounded-collage sm:h-[222px]"
        />
        <div className="flex h-[180px] flex-col justify-between rounded-collage bg-gold p-5 text-ink sm:h-[222px] sm:p-7">
          <MapPin size={34} strokeWidth={1.8} aria-hidden="true" />
          <p className="font-display text-lg leading-[1.2] font-extrabold sm:text-[22px]">{plateau.tile}</p>
        </div>
      </div>

      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
        <Eyebrow>{plateau.eyebrow}</Eyebrow>
        <h2 className="font-display text-[40px] leading-[1.02] font-black tracking-[-0.01em] sm:text-[52px]">
          <HeadlineText value={plateau.title} />
        </h2>
        <p className="text-[17px] leading-[1.65] text-text">{plateau.body}</p>
        <FactsList facts={plateau.facts} />
      </div>
    </Container>
  );
}
