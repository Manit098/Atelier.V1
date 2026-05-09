import { PROCESS_STEPS } from "@/data/site";

export function Process() {
  return (
    <section
      id="process"
      className="py-24 sm:py-32 md:py-40 px-5 sm:px-8 md:px-20 max-w-7xl mx-auto scroll-mt-24"
    >
      <header className="mb-12 sm:mb-20 text-center">
        <span className="label-caps text-pulse mb-3 sm:mb-4 block">Methodology</span>
        <h2 className="headline-lg text-foreground uppercase">Our Process</h2>
      </header>

      <div className="relative">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-8 left-0 w-full h-px bg-white/10"
        />
        <div
          aria-hidden="true"
          className="lg:hidden absolute top-0 bottom-0 left-8 w-px bg-white/10"
        />

        <ol className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 relative z-10">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.num}
              className="flex flex-row lg:flex-col items-start gap-6 lg:gap-0 text-left"
            >
              <div
                className={[
                  "shrink-0 w-16 h-16 rounded-full flex items-center justify-center",
                  "font-display font-bold text-xl lg:mb-8",
                  step.filled
                    ? "bg-foreground text-background"
                    : "bg-surface-high border border-white/20 text-foreground",
                ].join(" ")}
              >
                {step.num}
              </div>
              <div>
                <h3 className="headline-md text-foreground mb-3 sm:mb-4">{step.title}</h3>
                <p className="body-md text-on-surface-variant max-w-xs">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
