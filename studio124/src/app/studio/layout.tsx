import type { Metadata } from "next";
import { studioCopy } from "@/content/booking";
import { Container, Eyebrow } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: studioCopy.meta.title,
  robots: { index: false, follow: false },
};

/** Staff area: requests, payments and blocked slots. Every page and action checks the staff session itself. */
export default function StudioLayout({ children }: LayoutProps<"/studio">) {
  return (
    <main>
      <Container className="flex flex-col gap-8 pt-4 pb-24 md:pt-8">
        <Eyebrow>{studioCopy.eyebrow}</Eyebrow>
        {children}
      </Container>
    </main>
  );
}
