import { createFileRoute } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { PageHero } from "@/components/page-hero";
import { PageShell } from "@/components/page-shell";
import markImg from "@/assets/contact-mark.jpg";
import toolsImg from "@/assets/contact-tools.jpg";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — ATELIER.V1" },
      {
        name: "description",
        content:
          "Initiate a project with ATELIER. We're accepting high-impact engineering inquiries for Q3 and Q4.",
      },
      { property: "og:title", content: "Contact — ATELIER.V1" },
      {
        property: "og:description",
        content:
          "Let's build something resilient. Submit a project brief to the atelier.",
      },
      { property: "og:image", content: toolsImg },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const CLASSIFICATIONS = [
  "Digital Craft",
  "Systems Architecture",
  "Identity Design",
  "R&D Lab",
] as const;

const BUDGETS = [
  "$50,000 — $100,000",
  "$100,000 — $250,000",
  "$250,000+",
  "Undisclosed",
] as const;

const TIMELINES = ["Under 3 Months", "3 — 6 Months", "Over 6 Months"] as const;

const RIBBON = [
  "Crafted in Berlin",
  "Engineered for Scale",
  "Future Proof Systems",
  "Atelier V1",
] as const;

function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Project Initiation"
        title={
          <>
            Let's build<br />
            <span className="text-on-surface-variant/40">something</span>
            <br />
            resilient.
          </>
        }
        lead="Our atelier is currently accepting high-impact engineering inquiries for Q3 and Q4. We specialize in turning complex architectural visions into digital reality."
      />

      {/* Form + Sidebar */}
      <section className="px-5 sm:px-8 md:px-20 max-w-7xl mx-auto pb-24 sm:pb-32 md:pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <aside className="lg:col-span-4 flex flex-col gap-10">
            <ContactBlock
              heading="Direct"
              items={[
                { label: "hello@atelier.v1", href: "mailto:hello@atelier.v1" },
                { label: "+1 (555) 012-3456", href: "tel:+15550123456" },
              ]}
            />
            <ContactBlock
              heading="Location"
              items={[{ label: "Berlin — DE" }, { label: "Silicon Valley — US" }]}
            />
            <div className="relative aspect-square bg-surface-low overflow-hidden border border-white/5">
              <img
                src={markImg}
                alt="Atelier wireframe sphere"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </aside>

          <div className="lg:col-span-8">
            <ProjectForm />
          </div>
        </div>
      </section>

      {/* Ribbon */}
      <div className="border-y border-white/5 bg-surface-lowest py-8 overflow-hidden">
        <div
          className="ticker"
          style={{ "--ticker-duration": "38s" } as React.CSSProperties}
        >
          <div className="ticker__track flex items-center whitespace-nowrap">
            {Array.from({ length: 3 }).flatMap((_, idx) =>
              RIBBON.map((t, i) => (
                <span
                  key={`${idx}-${i}`}
                  className="font-display font-semibold uppercase tracking-tight text-2xl sm:text-3xl md:text-4xl text-foreground/30 px-8 flex items-center gap-6"
                >
                  {t}
                  <span className="text-pulse" aria-hidden="true">✦</span>
                </span>
              )),
            )}
          </div>
        </div>
      </div>

      {/* Closing manifesto */}
      <section className="py-24 sm:py-32 md:py-40 px-5 sm:px-8 md:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <h2 className="headline-lg text-foreground uppercase mb-8 text-balance">
              No templates.<br /> Only architecture.
            </h2>
            <p className="body-md text-on-surface-variant max-w-md mb-10">
              We don't just build websites; we construct digital legacies. Every
              project at ATELIER is a unique engineering feat, optimized for
              maximum performance and unparalleled aesthetic impact.
            </p>
            <dl className="grid grid-cols-2 gap-8 max-w-sm">
              <Stat value="42+" label="Projects Shipped" />
              <Stat value="09" label="Global Awards" />
            </dl>
          </div>
          <div className="lg:col-span-6 relative aspect-[4/3] bg-surface-low overflow-hidden">
            <img
              src={toolsImg}
              alt="Architectural drafting tools"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="font-display font-bold text-foreground text-4xl sm:text-5xl mb-2">
        {value}
      </dt>
      <dd className="label-caps text-on-surface-variant opacity-70">{label}</dd>
    </div>
  );
}

function ContactBlock({
  heading,
  items,
}: {
  heading: string;
  items: readonly { label: string; href?: string }[];
}) {
  return (
    <div>
      <div className="label-caps text-pulse mb-3">{heading}</div>
      <ul className="flex flex-col gap-1">
        {items.map((it) => (
          <li key={it.label}>
            {it.href ? (
              <a
                href={it.href}
                className="font-display text-foreground hover:text-pulse transition-colors focus-ring"
              >
                {it.label}
              </a>
            ) : (
              <span className="font-display text-foreground">{it.label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectForm() {
  const [classification, setClassification] = useState<string>(CLASSIFICATIONS[1]);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-surface-low p-8 sm:p-12 border-l-2 border-pulse">
        <span className="label-caps text-pulse mb-4 block">Protocol Received</span>
        <h2 className="headline-md text-foreground mb-4">
          Brief logged. We'll be in touch within 48h.
        </h2>
        <p className="body-md text-on-surface-variant">
          A member of the atelier will review your submission and respond from{" "}
          <span className="text-foreground">hello@atelier.v1</span>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="bg-surface-low p-6 sm:p-10 md:p-12 flex flex-col gap-8"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        <Field id="name" label="Full Name" placeholder="John Doe" required />
        <Field
          id="email"
          type="email"
          label="Electronic Mail"
          placeholder="email@address.com"
          required
        />
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="label-caps text-pulse mb-2">Project Classification</legend>
        <div className="flex flex-wrap gap-2">
          {CLASSIFICATIONS.map((c) => {
            const active = classification === c;
            return (
              <button
                type="button"
                key={c}
                onClick={() => setClassification(c)}
                aria-pressed={active}
                className={[
                  "label-caps px-4 py-3 transition-colors focus-ring border",
                  active
                    ? "bg-pulse-deep border-pulse text-foreground"
                    : "border-white/15 text-on-surface-variant hover:border-pulse hover:text-foreground",
                ].join(" ")}
              >
                {c}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        <Select id="budget" label="Budget Allocation" options={BUDGETS} />
        <Select id="timeline" label="Launch Timeline" options={TIMELINES} />
      </div>

      <Field
        id="brief"
        label="Technical Brief / Vision"
        as="textarea"
        placeholder="Describe the structural complexity and intimate objective…"
      />

      <div className="flex justify-start pt-2">
        <button
          type="submit"
          className="bg-foreground text-background label-caps px-8 py-4 hover:bg-pulse hover:text-foreground transition-colors focus-ring inline-flex items-center gap-3"
        >
          Submit Protocol <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  as?: "input" | "textarea";
};

function Field({ id, label, type = "text", placeholder, required, as = "input" }: FieldProps) {
  const baseClass =
    "w-full bg-transparent border-b border-white/15 py-3 font-display text-foreground placeholder:text-on-surface-variant/40 focus:outline-none focus:border-pulse transition-colors";

  return (
    <div className="flex flex-col gap-3">
      <label htmlFor={id} className="label-caps text-pulse">
        {label}
      </label>
      {as === "textarea" ? (
        <textarea
          id={id}
          name={id}
          placeholder={placeholder}
          required={required}
          rows={4}
          className={baseClass + " resize-y"}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          required={required}
          className={baseClass}
        />
      )}
    </div>
  );
}

function Select({
  id,
  label,
  options,
}: {
  id: string;
  label: string;
  options: readonly string[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor={id} className="label-caps text-pulse">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={id}
          className="w-full appearance-none bg-transparent border-b border-white/15 py-3 pr-8 font-display text-foreground focus:outline-none focus:border-pulse transition-colors"
        >
          {options.map((o) => (
            <option key={o} value={o} className="bg-surface-low text-foreground">
              {o}
            </option>
          ))}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant"
        >
          ▾
        </span>
      </div>
    </div>
  );
}
