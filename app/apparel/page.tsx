import { apparel, business } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/home/CtaBand";
import { PreorderForm } from "@/components/apparel/PreorderForm";
import { Container, SectionHead } from "@/components/ui";

export const metadata = pageMeta({
  title: "Apparel — Hoodie Preorder | Mike's Automotive Detailing, Leonardtown MD",
  description: `Preorder the ${business.name} shop hoodie — $${apparel.item.price}. Pick up at the shop in Leonardtown, MD or ship anywhere in the US for a flat $${apparel.shipping}.`,
  path: "/apparel",
  image: apparel.image.src,
});

export default function ApparelPage() {
  const steps = [
    { t: "Fill out the form", b: "Name, phone, size, and pickup or shipping." },
    { t: "Pay with PayPal", b: `Your total (tax${apparel.shipping ? ` and $${apparel.shipping} shipping if you ship` : ""}) is filled in — put your name in the PayPal note.` },
    { t: "Mike texts you", b: "When your hoodie is ready to pick up or on its way." },
  ];
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Apparel", path: "/apparel" }])} />
      <section className="relative pt-36 pb-24 sm:pt-44">
        <div aria-hidden className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(50%_80%_at_50%_0%,rgb(227_25_31/0.16),transparent_70%)]" />
        <Container className="relative">
          <SectionHead
            as="h1"
            eyebrow="Apparel · Preorder"
            title={
              <>
                <span className="chrome">The shop hoodie.</span> <span className="text-red">${apparel.item.price}.</span>
              </>
            }
            lead={apparel.item.description}
          />
        </Container>
        <Container className="relative mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <figure className="overflow-hidden rounded-[2rem] bg-[#d9d9db] ring-1 ring-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={apparel.image.src} alt={apparel.image.alt} width={apparel.image.width} height={apparel.image.height} className="h-auto w-full" />
            </figure>
            <p className="mt-3 text-center text-xs text-muted">Front and back. Preview mockup — final print may vary slightly.</p>
            <ol className="mt-8 grid gap-3">
              {steps.map((s, i) => (
                <li key={s.t} className="flex gap-4 rounded-2xl bg-carbon p-5 ring-1 ring-white/10">
                  <span className="hex-clip font-wide flex h-10 w-11 shrink-0 items-center justify-center bg-red text-sm font-black text-white">{i + 1}</span>
                  <span>
                    <span className="block font-extrabold text-white uppercase">{s.t}</span>
                    <span className="mt-1 block text-chrome/85">{s.b}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <PreorderForm />
          </div>
        </Container>
      </section>
      <CtaBand title="Rep the shop. Then bring the car." />
    </>
  );
}
