import { business } from "@/content/site";
import { Photo } from "../Photo";
import { CallTextButtons, Container, SectionHead } from "../ui";

export function MeetMike({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const hero = headingAs === "h1";
  const rv = hero ? {} : { "data-reveal": true };
  const stats = [
    { k: `Est. ${business.established}`, v: "Full time, all in" },
    { k: business.stats.detailsCompleted, v: "Details completed" },
    { k: "2", v: "Certifications (IGL + LowGlow)" },
    { k: `Since ${business.stats.fleetSince}`, v: "Trusted with a local truck fleet" },
  ];
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="mike-title">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_40%,rgb(227_25_31/0.12),transparent_70%)]" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative grid grid-cols-[1.15fr_1fr] gap-4">
          <div className="relative row-span-2 aspect-[434/646] overflow-hidden rounded-[2rem] ring-1 ring-white/15" {...rv}>
            <Photo slug="mike-polisher-c8" alt="Mike Tippett with a polisher next to a black C8 Corvette" sizes="(min-width: 1024px) 26vw, 52vw" position="50% 30%" eager={hero} />
          </div>
          <div className="relative mt-10 aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-white/15" data-reveal data-reveal-delay="140">
            <Photo slug="mike-pressure-wash" alt="Mike pressure-washing a customer's car in his Mike's Automotive Detailing IGL shirt" sizes="(min-width: 1024px) 22vw, 44vw" position="45% 50%" />
          </div>
          <div className="flex items-end" data-reveal data-reveal-delay="220">
            <p className="font-wide text-sm leading-snug font-black text-white uppercase">
              Real person.
              <br />
              <span className="text-red-text">Real work.</span>
            </p>
          </div>
        </div>

        <div>
          <SectionHead
            eyebrow={`Meet ${business.ownerFirst}`}
            as={headingAs}
            title={
              <span id="mike-title">
                <span className="chrome">Hey, I&apos;m Mike.</span> <span className="text-red">Come holla.</span>
              </span>
            }
          />
          <div className="mt-6 grid gap-4 text-lg leading-relaxed text-chrome/90" {...rv}>
            <p>
              I&apos;m Mike, the owner of {business.name} in Leonardtown, Maryland. I started with detailing, and over time the shop grew to include window tint, car audio, custom lighting, and vehicle accessories. Whether I&apos;m bringing a daily driver back to life or putting the finishing touches on a build, I take pride in doing the job right.
            </p>
            <p>
              I offer interior and exterior detailing, ceramic coatings, window tint, car audio upgrades, and accessory installation. I also install ambient lighting, underglow, and starlight headliners. I&apos;m a certified IGL Coatings installer and a LowGlow dealer and certified installer.
            </p>
            <p>
              I take the quality of the parts and accessories I use just as seriously as the quality of the installation. I&apos;ll help you choose products that fit your vehicle, your goals, and your budget. I pay attention to how everything fits and functions, right down to how the wiring is secured behind the panels.
            </p>
            <p>
              If you&apos;re in Southern Maryland and have something in mind for your vehicle, get in touch. I&apos;d be happy to hear what you have in mind and help you find the best fit for you and your vehicle.
            </p>
            <p className="font-bold text-white">We love when customers come in and chat. Stop by for questions, quotes, products — or just to talk cars.</p>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-3" data-reveal>
            {stats.map((s) => (
              <div key={s.v} className="rounded-2xl bg-carbon p-4 ring-1 ring-white/10">
                <dt className="sr-only">{s.v}</dt>
                <dd>
                  <span className="font-wide block text-2xl font-black text-white">{s.k}</span>
                  <span className="text-sm text-muted">{s.v}</span>
                </dd>
              </div>
            ))}
          </dl>
          <CallTextButtons className="mt-8" />
        </div>
      </Container>
    </section>
  );
}
