import { harnessFix } from "@/content/site";
import { cn } from "@/lib/cn";
import { Photo } from "../Photo";
import { Container, SectionHead } from "../ui";

/** Audio page: a radio harness another shop left behind, next to the one Mike rebuilt. */
export function HarnessBeforeAfter() {
  if (!harnessFix.show) return null;
  const shots = [
    { ...harnessFix.before, label: "Before", tone: "bg-black/60 text-white ring-white/25" },
    { ...harnessFix.after, label: "After", tone: "bg-red text-white ring-red" },
  ];
  return (
    <section className="relative py-20 sm:py-28" aria-labelledby="harness-title">
      <Container>
        <SectionHead
          eyebrow={harnessFix.eyebrow}
          title={
            <span id="harness-title">
              <span className="chrome">{harnessFix.titleA}</span> <span className="text-red">{harnessFix.titleB}</span>
            </span>
          }
          lead={harnessFix.lead}
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {shots.map((s, i) => (
            <figure key={s.label} data-reveal data-reveal-delay={i * 120}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-jet ring-1 ring-white/10">
                <Photo slug={s.photo} alt={s.alt} sizes="(min-width: 640px) 46vw, 92vw" position={s.position} />
                <span className={cn("absolute top-3 left-3 rounded-full px-3 py-1.5 text-xs font-extrabold tracking-wide uppercase ring-1 backdrop-blur-sm", s.tone)}>
                  {s.label}
                </span>
              </div>
              <figcaption className="mt-3 leading-relaxed text-chrome/85">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
