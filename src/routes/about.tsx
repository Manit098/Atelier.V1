import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { PageShell } from "@/components/page-shell";
import studioImg from "@/assets/about-studio.jpg";
import synthesisImg from "@/assets/process-synthesis.jpg";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — ATELIER.V1" },
      {
        name: "description",
        content:
          "Atelier is a high-end engineering studio at the intersection of structural brutalism and digital luxury. We build interfaces that feel architected, not decorated.",
      },
      { property: "og:title", content: "About — ATELIER.V1" },
      {
        property: "og:description",
        content:
          "We don't design — we construct. Founded on the principle of intentional silence.",
      },
      { property: "og:image", content: studioImg },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const PILLARS = [
  {
    version: "V1.0",
    title: "Technical Sovereignty",
    body: "We own every line of code. By avoiding bloated frameworks and generic templates, we ensure absolute sovereignty over the digital environment. This results in blazing speed and surgical precision.",
  },
  {
    version: "V2.0",
    title: "Sensory Refinement",
    body: "Luxury is felt, not just seen. We focus on micro-interactions that provide tactile feedback to the user, creating a sensory loop that feels expensive and intentional.",
  },
  {
    version: "V3.0",
    title: "Brutalist Architecture",
    body: "Our design language is rooted in truth. We do not hide structures; we celebrate them. Visible grids, monospaced typography, and hard edges provide a foundation of trust and technical competence.",
  },
] as const;

const RIBBON = [
  "Digital Atelier",
  "Elite Engineering",
  "Intentional Silence",
] as const;

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Who we are"
        title={<>Engineering<br className="hidden sm:block" /> digital elegance.</>}
        lead="Atelier is a high-end engineering studio specializing in the intersection of structural brutalism and digital luxury. We build interfaces that feel architected, not decorated."
      >
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7" />
          <aside className="lg:col-span-5 bg-surface-low p-6 sm:p-8 border-l-2 border-pulse">
            <span className="w-10 h-10 border border-white/20 flex items-center justify-center font-display text-foreground mb-4">
              ⌂
            </span>
            <p className="body-md text-on-surface-variant">
              Founded on the principle of <span className="text-foreground">"Intentional Silence,"</span>{" "}
              we prioritize the mechanical integrity of code to achieve a visual
              finish that is unapologetically elite.
            </p>
          </aside>
        </div>
      </PageHero>

      {/* Manifesto */}
      <section className="py-24 sm:py-32 md:py-40 px-5 sm:px-8 md:px-20 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-6 relative aspect-[4/5] sm:aspect-square bg-surface-low overflow-hidden">
            <img
              src={studioImg}
              alt="Atelier studio interior"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 lg:pt-12">
            <span className="label-caps text-pulse mb-4 block">The manifesto</span>
            <h2 className="headline-lg text-foreground uppercase mb-8 text-balance">
              We don't design.<br /> We construct.
            </h2>
            <p className="body-md text-on-surface-variant max-w-md">
              True digital craftsmanship lies in the tension between the invisible
              and the visible. We leverage raw structural power to deliver sleek,
              polished experiences. Every interaction is a deliberate choice; every
              pixel is an engineering feat.
            </p>
          </div>
        </div>
      </section>

      {/* Triptych */}
      <section className="bg-surface-lowest py-24 sm:py-32 md:py-40 px-5 sm:px-8 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          <article className="lg:col-span-7 bg-background p-8 sm:p-12">
            <span className="label-caps text-pulse mb-4 block">01 / Structural Integrity</span>
            <h3 className="headline-md text-foreground uppercase mb-4">
              The code is the craft
            </h3>
            <p className="body-md text-on-surface-variant max-w-md">
              Our engineering foundations are built with the same precision as
              physical skyscrapers. We prioritize performance as the ultimate form
              of luxury.
            </p>
          </article>
          <article className="lg:col-span-5 bg-pulse-deep p-8 sm:p-12 flex flex-col justify-between">
            <span className="w-12 h-12 border border-foreground/30 flex items-center justify-center text-foreground">⌬</span>
            <div>
              <span className="label-caps text-foreground/80 mb-3 block">Pure Essence</span>
              <p className="font-display font-semibold text-foreground text-2xl uppercase leading-tight">
                Removing the unnecessary until only excellence remains.
              </p>
            </div>
          </article>
          <article className="lg:col-span-5 relative aspect-[4/3] bg-surface-low overflow-hidden">
            <img
              src={synthesisImg}
              alt="Synthesis"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </article>
          <article className="lg:col-span-7 bg-background p-8 sm:p-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <span className="label-caps text-pulse mb-3 block">02 / Visual Silence</span>
              <p className="body-md text-on-surface-variant">
                We utilize massive negative space to create a "cinematic" experience.
                The user is forced to focus on the story, unencumbered by digital noise.
              </p>
            </div>
            <div>
              <span className="label-caps text-pulse mb-3 block">03 / Future Proof</span>
              <p className="body-md text-on-surface-variant">
                Our atelier builds for the next decade, not the next trend. We create
                timeless digital assets that maintain their value and performance over time.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Ribbon */}
      <div className="border-y border-white/5 bg-background py-10 overflow-hidden">
        <div
          className="ticker"
          style={{ "--ticker-duration": "40s" } as React.CSSProperties}
        >
          <div className="ticker__track flex items-center whitespace-nowrap">
            {Array.from({ length: 4 }).flatMap((_, idx) =>
              RIBBON.map((label, i) => (
                <span
                  key={`${idx}-${i}`}
                  className="font-display font-semibold uppercase tracking-tight text-2xl sm:text-3xl md:text-4xl text-foreground/40 px-8 flex items-center gap-8"
                >
                  {label}
                  <span className="text-pulse text-base" aria-hidden="true">●</span>
                </span>
              )),
            )}
          </div>
        </div>
      </div>

      {/* Pillars */}
      <section className="py-24 sm:py-32 md:py-40 px-5 sm:px-8 md:px-20 max-w-7xl mx-auto">
        <header className="mb-12 sm:mb-20">
          <span className="label-caps text-pulse mb-4 block">Foundations</span>
          <h2 className="headline-lg text-foreground uppercase text-balance">
            The core pillars
          </h2>
        </header>
        <ol className="flex flex-col divide-y divide-white/10 border-y border-white/10">
          {PILLARS.map((p) => (
            <li
              key={p.version}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 py-10 sm:py-14 group"
            >
              <div className="md:col-span-2 label-caps text-pulse">{p.version}</div>
              <h3 className="md:col-span-4 headline-md text-foreground uppercase">
                {p.title}
              </h3>
              <p className="md:col-span-6 body-md text-on-surface-variant max-w-xl">
                {p.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32 md:py-40 px-5 sm:px-8 text-center technical-grid border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="display-xl text-foreground uppercase mb-10 text-balance">
            Ready to ascend?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="crimson-glow bg-foreground text-background label-caps px-10 py-5 hover:bg-foreground/95 transition-colors focus-ring"
            >
              Start Your Project
            </Link>
            <Link
              to="/"
              hash="work"
              className="border border-white/20 text-foreground label-caps px-10 py-5 hover:border-pulse hover:text-pulse transition-colors focus-ring"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
