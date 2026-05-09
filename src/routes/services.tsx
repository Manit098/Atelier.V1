import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { PageShell } from "@/components/page-shell";
import strategyImg from "@/assets/services-strategy.jpg";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Services — ATELIER.V1" },
      {
        name: "description",
        content:
          "Strategy, product design, and engineering for brands operating at the intersection of structural brutalism and digital luxury.",
      },
      { property: "og:title", content: "Services — ATELIER.V1" },
      {
        property: "og:description",
        content:
          "Strategy, product design, and engineering for the world's most ambitious brands.",
      },
      { property: "og:image", content: strategyImg },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const CAPABILITIES = [
  "Strategy",
  "Product Design",
  "Engineering",
  "Cloud Architecture",
] as const;

const STRATEGY_BULLETS = [
  "Market Dominance Architecture",
  "Technical Roadmap Analysis",
  "User Behavior Forensics",
] as const;

const DESIGN_TILES = [
  {
    num: "01",
    title: "Interface Dynamics",
    description:
      "High-fidelity motion and micro-interactions that define the tactile response of digital surfaces.",
    bullets: ["Custom Shader Dev", "Haptic Feedback Mapping", "Motion Primitives"],
  },
  {
    num: "02",
    title: "Design Systems",
    description:
      "Architecting scalable libraries that maintain visual integrity across global deployments.",
    bullets: ["Tokenized Architecture", "Component Atomization", "Documentation Portals"],
  },
  {
    num: "03",
    title: "UX Forensics",
    description:
      "Data-driven research that uncovers the psychological friction in the user journey.",
    bullets: ["Biometric Analysis", "Heatmap Deconstruction", "Cognitive Load Testing"],
  },
] as const;

const STACKS = [
  {
    title: "Frontend",
    body: "Next.js, Three.js, WebGL, Tailwind, GSAP. Optimized for sub-second delivery.",
  },
  {
    title: "Backend",
    body: "Go, Rust, Node.js. Serverless architecture with high-concurrency handling.",
  },
  {
    title: "Infrastructure",
    body: "AWS, GCP, Terraform. Multi-region redundancy and auto-scaling.",
  },
  {
    title: "Blockchain",
    body: "Solidity, CosmWasm. Enterprise-grade smart contract auditing.",
  },
] as const;

function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Capabilities"
        title={<>High-end engineering<br className="hidden sm:block" /> atelier.</>}
        meta={
          <>
            <span>LOC_40.7128° N, 74.0060° W</span>
            <span>VER_2.0.48_STABLE</span>
          </>
        }
        lead="We operate at the intersection of structural brutalism and digital luxury, crafting bespoke systems for the world's most ambitious brands."
      >
        <ul className="mt-12 sm:mt-16 flex flex-wrap gap-x-6 gap-y-4 label-caps text-on-surface-variant">
          {CAPABILITIES.map((cap, i) => (
            <li key={cap} className="flex items-center gap-3">
              <span>{cap}</span>
              {i < CAPABILITIES.length - 1 && (
                <span className="w-1.5 h-1.5 rounded-full bg-pulse" aria-hidden="true" />
              )}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* 01 — Strategy */}
      <section className="py-24 sm:py-32 md:py-40 px-5 sm:px-8 md:px-20 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <span className="label-caps text-pulse mb-4 block">01 / Strategy</span>
            <h2 className="headline-lg text-foreground uppercase mb-8 text-balance">
              Structural<br /> foundations.
            </h2>
            <p className="body-md text-on-surface-variant max-w-md mb-10">
              We define the digital blueprint. Our strategy phase isn't just about
              market research — it's about identifying the tectonic shifts required
              to position your product at the absolute top of its class.
            </p>
            <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
              {STRATEGY_BULLETS.map((b) => (
                <li
                  key={b}
                  className="py-4 flex items-center justify-between font-display text-foreground hover:text-pulse transition-colors group cursor-pointer"
                >
                  <span>{b}</span>
                  <span aria-hidden="true" className="opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all">↗</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 relative aspect-[4/5] sm:aspect-[16/12] bg-surface-low overflow-hidden">
            <img
              src={strategyImg}
              alt="Architectural data corridor"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 label-caps text-on-surface-variant opacity-80">
              <div>OUTPUT_LOG</div>
              <div className="mt-2 opacity-60">ANALYZING MARKET VECTORS</div>
              <div className="opacity-60">OPTIMIZING USER FLOW_04</div>
              <div className="text-pulse mt-2">STATUS: READY_FOR_DEPLOY</div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Product Design */}
      <section className="bg-surface-lowest py-24 sm:py-32 md:py-40">
        <div className="px-5 sm:px-8 md:px-20 max-w-7xl mx-auto">
          <header className="mb-12 sm:mb-20">
            <span className="label-caps text-pulse mb-4 block">02 / Product Design</span>
            <h2 className="headline-lg text-foreground uppercase text-balance max-w-3xl">
              Visual obsidian.
            </h2>
            <p className="body-md text-on-surface-variant max-w-2xl mt-6">
              Design is engineering made visible. We utilize glassmorphic layers,
              brutalist grids, and editorial movement to create interfaces that feel
              like physical artifacts.
            </p>
          </header>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
            {DESIGN_TILES.map((tile) => (
              <li
                key={tile.num}
                className="bg-background p-8 sm:p-10 group hover:bg-surface-low transition-colors duration-500"
              >
                <div className="flex items-start justify-between mb-8">
                  <span className="font-display font-bold text-2xl opacity-30 group-hover:opacity-100 transition-opacity">
                    {tile.num}
                  </span>
                  <span className="w-10 h-10 border border-white/20 flex items-center justify-center text-pulse">
                    ◇
                  </span>
                </div>
                <h3 className="headline-md text-foreground mb-4">{tile.title}</h3>
                <p className="body-md text-on-surface-variant mb-8">{tile.description}</p>
                <ul className="flex flex-col gap-2">
                  {tile.bullets.map((b) => (
                    <li key={b} className="label-caps text-on-surface-variant opacity-70">
                      — {b}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 — Engineering */}
      <section className="py-24 sm:py-32 md:py-40 px-5 sm:px-8 md:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="label-caps text-pulse mb-4 block">03 / Engineering</span>
            <h2 className="headline-lg text-foreground uppercase mb-8 text-balance">
              Technical mastery.
            </h2>

            <dl className="flex flex-col gap-6 sm:gap-8">
              {STACKS.map((stack) => (
                <div key={stack.title} className="border-t border-white/10 pt-6">
                  <dt className="label-caps text-pulse mb-2">{stack.title}</dt>
                  <dd className="body-md text-on-surface-variant">{stack.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="lg:col-span-7 bg-surface-low p-8 sm:p-12 flex flex-col justify-between gap-12">
            <div className="flex items-start justify-between">
              <span className="w-12 h-12 border border-white/20 flex items-center justify-center font-display text-foreground">
                ⌗
              </span>
              <div className="text-right">
                <div className="label-caps text-on-surface-variant opacity-60 mb-1">
                  System Integrity
                </div>
                <div className="font-display font-bold text-3xl sm:text-4xl text-foreground">
                  99.999%
                </div>
              </div>
            </div>
            <div>
              <h3 className="headline-md text-foreground mb-4">Hard-coded excellence.</h3>
              <p className="body-md text-on-surface-variant max-w-md mb-8">
                Our code isn't just functional; it's clean, audited, and built to
                survive the evolution of the web. We build "unbreakable" systems
                that serve as the backbone for luxury digital experiences.
              </p>
              <Link
                to="/contact"
                className="inline-block bg-foreground text-background label-caps px-6 py-4 hover:bg-pulse hover:text-foreground transition-colors focus-ring"
              >
                Engage the atelier
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
