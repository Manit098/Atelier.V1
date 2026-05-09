import { Link } from "@tanstack/react-router";
import { LOCATIONS } from "@/data/site";

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="py-24 sm:py-32 md:py-40 px-5 sm:px-8 text-center technical-grid scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="display-xl text-foreground uppercase mb-8 sm:mb-10 text-balance">
          Build the future<br className="hidden sm:block" /> with us.
        </h2>
        <p className="body-lg text-on-surface-variant mb-12 sm:mb-16 max-w-xl mx-auto text-balance">
          Join a selected group of visionaries and industry leaders in creating the
          next generation of digital excellence.
        </p>
        <Link
          to="/contact"
          className="inline-block crimson-glow bg-foreground text-background label-caps text-sm tracking-[0.25em] px-10 sm:px-14 py-5 sm:py-6 hover:bg-foreground/95 transition-colors focus-ring"
        >
          Launch Project
        </Link>
        <ul className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto opacity-40 label-caps">
          {LOCATIONS.map((city) => (
            <li key={city}>[ {city} ]</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
