import { SERVICES } from "@/data/site";

export function Services() {
  return (
    <section
      id="services"
      className="bg-surface-lowest py-24 sm:py-32 md:py-40 scroll-mt-24"
    >
      <div className="px-5 sm:px-8 md:px-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
        <header className="lg:col-span-4 border-l-2 border-pulse/60 pl-6 sm:pl-8">
          <span className="label-caps text-pulse mb-3 sm:mb-4 block">Expertise</span>
          <h2 className="headline-lg text-foreground uppercase mb-6 sm:mb-8">
            Building the impossible.
          </h2>
          <p className="body-md text-on-surface-variant max-w-md">
            We bridge the gap between creative vision and technical execution through
            a rigorous engineering approach.
          </p>
        </header>

        <ul className="lg:col-span-8 flex flex-col gap-px bg-white/10">
          {SERVICES.map((service) => (
            <li
              key={service.num}
              className="bg-background p-6 sm:p-8 md:p-12 flex justify-between items-start gap-4 sm:gap-8 group hover:bg-surface-low transition-colors duration-500"
            >
              <div className="flex gap-5 sm:gap-8 md:gap-12">
                <span className="font-display font-bold text-xl sm:text-2xl md:text-3xl opacity-30 group-hover:opacity-100 transition-opacity">
                  {service.num}
                </span>
                <div>
                  <h3 className="headline-md text-foreground mb-3 sm:mb-4">
                    {service.title}
                  </h3>
                  <p className="body-md text-on-surface-variant max-w-md">
                    {service.description}
                  </p>
                </div>
              </div>
              <span
                aria-hidden="true"
                className="w-2 h-2 bg-on-surface-variant opacity-30 group-hover:bg-pulse group-hover:opacity-100 transition-all mt-3 shrink-0"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
