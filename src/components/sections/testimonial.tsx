import marcus from "@/assets/avatar-marcus.jpg";

export function Testimonial() {
  return (
    <section
      id="about"
      className="bg-pulse-deep py-24 sm:py-32 md:py-40 px-5 sm:px-8 md:px-20 relative overflow-hidden scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="absolute -top-10 sm:-top-20 right-0 font-display font-bold text-[220px] sm:text-[320px] md:text-[420px] leading-none opacity-10 select-none pointer-events-none text-foreground"
      >
        “
      </div>
      <div className="max-w-5xl mx-auto relative z-10">
        <span className="label-caps text-foreground/70 mb-6 sm:mb-10 block">
          Client Perspective
        </span>
        <blockquote className="font-display font-bold uppercase text-foreground leading-[1.05] tracking-tight text-3xl sm:text-5xl md:text-6xl lg:text-7xl mb-10 sm:mb-16 text-balance">
          “Atelier doesn't just build software; they engineer digital artifacts that
          redefine what luxury means in the modern era.”
        </blockquote>
        <figcaption className="flex items-center gap-5 sm:gap-6">
          <img
            src={marcus}
            alt="Marcus Vaughen"
            loading="lazy"
            decoding="async"
            className="w-14 h-14 sm:w-16 sm:h-16 object-cover grayscale"
          />
          <div>
            <div className="font-display font-semibold text-foreground text-lg sm:text-xl">
              Marcus Vaughen
            </div>
            <div className="label-caps text-foreground/70 mt-1">
              CEO, Nexus Automotive Group
            </div>
          </div>
        </figcaption>
      </div>
    </section>
  );
}
