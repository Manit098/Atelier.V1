import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { PageShell } from "@/components/page-shell";
import discoveryImg from "@/assets/process-discovery.jpg";
import synthesisImg from "@/assets/process-synthesis.jpg";
import executionImg from "@/assets/process-execution.jpg";

export const Route = createFileRoute("/process")({
  component: ProcessPage,
  head: () => ({
    meta: [
      { title: "Process — ATELIER.V1" },
      {
        name: "description",
        content:
          "Discovery, Synthesis, Execution. Our methodology is a synthesis of architectural precision and digital alchemy.",
      },
      { property: "og:title", content: "Process — ATELIER.V1" },
      {
        property: "og:description",
        content:
          "A three-phase methodology for engineering enduring digital systems.",
      },
      { property: "og:image", content: synthesisImg },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function ProcessPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Methodology.v1"
        title={<>Engineering<br className="hidden sm:block" /> the future.</>}
        lead="Our methodology is a synthesis of architectural precision and digital alchemy. We don't just build products; we craft systems that endure."
      />

      {/* Marquee phase indicator */}
      <div className="border-y border-white/5 py-8 overflow-hidden bg-surface-lowest">
        <div className="ticker" style={{ "--ticker-duration": "44s" } as React.CSSProperties}>
          <div className="ticker__track flex items-center whitespace-nowrap">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="font-display font-bold uppercase tracking-tight text-3xl sm:text-5xl md:text-7xl text-foreground/10 px-8"
              >
                Discovery <span className="text-pulse/70 mx-4">/</span> Synthesis{" "}
                <span className="text-pulse/70 mx-4">/</span> Execution{" "}
                <span className="text-pulse/70 mx-4">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <Phase
        num="01"
        title="Discovery"
        eyebrow="— Understanding the archetype"
        body="We begin every journey by stripping away the noise. Through intense stakeholder synchronization and market structural analysis, we uncover the core purpose of your digital existence."
        image={discoveryImg}
        imageAlt="Discovery phase — architectural data lattice"
        imageSide="right"
        meta={["Technographic Audit", "Psychographic Mapping"]}
      />

      <Phase
        num="02"
        title="Synthesis"
        eyebrow="— Architecting the solution"
        body="Data becomes direction. In this phase, we bridge the gap between abstract strategy and concrete engineering. We prototype the impossible, testing the boundaries of design and logic."
        image={synthesisImg}
        imageAlt="Synthesis phase — engineering schematics"
        imageSide="left"
        quote={`"Synthesis is the moment where chaos meets structure. We don't just solve problems; we define new standards."`}
      />

      <ExecutionPhase />

      {/* CTA */}
      <section className="py-24 sm:py-32 md:py-40 px-5 sm:px-8 text-center technical-grid border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="display-xl text-foreground uppercase mb-10 text-balance">
            Ready to build<br className="hidden sm:block" /> the extraordinary?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="crimson-glow bg-foreground text-background label-caps px-10 py-5 hover:bg-foreground/95 transition-colors focus-ring"
            >
              Initiate Project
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

type PhaseProps = {
  num: string;
  title: string;
  eyebrow: string;
  body: string;
  image: string;
  imageAlt: string;
  imageSide: "left" | "right";
  meta?: readonly string[];
  quote?: string;
};

function Phase({
  num,
  title,
  eyebrow,
  body,
  image,
  imageAlt,
  imageSide,
  meta,
  quote,
}: PhaseProps) {
  const textCol = imageSide === "right" ? "lg:order-1" : "lg:order-2";
  const imageCol = imageSide === "right" ? "lg:order-2" : "lg:order-1";

  return (
    <section className="py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-20 max-w-7xl mx-auto border-t border-white/5">
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <span
          aria-hidden="true"
          className="hidden lg:block absolute -top-4 left-0 font-display font-bold text-pulse/40 text-[140px] leading-none select-none"
        >
          {num}
        </span>

        <div className={`lg:col-span-6 ${textCol} lg:pt-32`}>
          <span className="label-caps text-pulse mb-4 block">{eyebrow}</span>
          <h2 className="headline-lg text-foreground uppercase mb-6 text-balance">
            {title}
          </h2>
          <p className="body-md text-on-surface-variant max-w-md mb-8">{body}</p>

          {meta && (
            <ul className="flex flex-col gap-3 border-t border-white/10 pt-6">
              {meta.map((m) => (
                <li
                  key={m}
                  className="flex items-center gap-4 label-caps text-on-surface-variant"
                >
                  <span className="w-1.5 h-1.5 bg-pulse rounded-full" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
          )}

          {quote && (
            <blockquote className="border-l-2 border-pulse pl-6 mt-6 body-md italic text-on-surface-variant max-w-md">
              {quote}
            </blockquote>
          )}
        </div>

        <div className={`lg:col-span-6 ${imageCol}`}>
          <div className="relative aspect-[4/5] sm:aspect-[16/12] bg-surface-low overflow-hidden">
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

const EXECUTION_TILES = [
  {
    title: "Precision Build",
    body: "Writing clean, scalable code that functions as a structural masterpiece. Every line is optimized for performance and longevity.",
  },
  {
    title: "Visual Mastery",
    body: "Crafting interfaces that feel like luxury objects. We use high-contrast aesthetics and fluid motion to create an immersive experience.",
  },
  {
    title: "Final Deployment",
    body: "Iterative testing and stress-loading ensures that the product is launch-ready and built to handle the future at scale.",
  },
] as const;

function ExecutionPhase() {
  return (
    <section className="py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-20 max-w-7xl mx-auto border-t border-white/5 relative">
      <span
        aria-hidden="true"
        className="hidden lg:block absolute top-16 left-5 md:left-20 font-display font-bold text-pulse/40 text-[140px] leading-none select-none"
      >
        03
      </span>

      <header className="lg:pl-48 mb-12 sm:mb-16">
        <span className="label-caps text-pulse mb-4 block">— Bringing it to life</span>
        <h2 className="headline-lg text-foreground uppercase">Execution</h2>
      </header>

      <ul className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 mb-12 sm:mb-16">
        {EXECUTION_TILES.map((tile, i) => (
          <li key={tile.title} className="bg-background p-8 sm:p-10">
            <div className="label-caps text-pulse mb-4">0{i + 1}</div>
            <h3 className="headline-md text-foreground mb-4">{tile.title}</h3>
            <p className="body-md text-on-surface-variant">{tile.body}</p>
          </li>
        ))}
      </ul>

      <div className="relative aspect-[16/9] sm:aspect-[21/9] bg-surface-low overflow-hidden">
        <img
          src={executionImg}
          alt="Execution phase — multi-monitor development environment"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
