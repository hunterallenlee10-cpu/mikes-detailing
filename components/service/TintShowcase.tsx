import { links, tintShowcase } from "@/content/site";
import { cn } from "@/lib/cn";
import { Photo } from "../Photo";
import { ChatIcon } from "../icons";
import { Button, Container, SectionHead } from "../ui";

// Where each tile sits: two rows on desktop (wide + tall, then tall + banner).
const shapes = {
  wide: { tile: "sm:col-span-2 lg:col-span-7", frame: "aspect-[5/4] sm:aspect-[7/5]", sizes: "(min-width: 1024px) 56vw, 92vw" },
  tall: { tile: "lg:col-span-5", frame: "aspect-[4/5] lg:aspect-auto", sizes: "(min-width: 1024px) 40vw, (min-width: 640px) 46vw, 92vw" },
  banner: { tile: "sm:col-span-2 lg:col-span-7", frame: "aspect-[17/10]", sizes: "(min-width: 1024px) 56vw, 92vw" },
} as const;

/** Tint page: Mike's own tint jobs. */
export function TintShowcase() {
  if (!tintShowcase.show || tintShowcase.shots.length === 0) return null;
  return (
    <section className="relative py-20 sm:py-28" aria-labelledby="tint-title">
      <Container>
        <SectionHead
          eyebrow={tintShowcase.eyebrow}
          title={
            <span id="tint-title">
              <span className="chrome">{tintShowcase.titleA}</span> <span className="text-red">{tintShowcase.titleB}</span>
            </span>
          }
          lead={tintShowcase.lead}
        />
        <div className="mt-12 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-12">
          {tintShowcase.shots.map((s, i) => {
            const shape = shapes[s.shape];
            return (
              <figure key={s.photo} className={cn("flex flex-col", shape.tile)} data-reveal data-reveal-delay={(i % 2) * 120}>
                <div className={cn("relative grow overflow-hidden rounded-3xl bg-jet ring-1 ring-white/10", shape.frame)}>
                  <Photo slug={s.photo} alt={s.alt} sizes={shape.sizes} position={s.position} />
                  <span className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1.5 text-xs font-extrabold tracking-wide text-white uppercase ring-1 ring-white/25 backdrop-blur-sm">
                    {s.label}
                  </span>
                </div>
                <figcaption className="mt-3 leading-relaxed text-chrome/85">{s.caption}</figcaption>
              </figure>
            );
          })}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-4" data-reveal>
          <Button href={links.sms} variant="red" track="text">
            <ChatIcon size={18} /> Text Mike about tint
          </Button>
          <Button href="#quote" variant="ghost">
            Get a free quote
          </Button>
        </div>
      </Container>
    </section>
  );
}
