export function Hero() {
  return (
    <header
      className={[
        "relative min-h-[100svh] flex flex-col items-center justify-center",
        "px-4 sm:px-6 md:px-8 lg:px-20 pt-24 sm:pt-28 md:pt-32 pb-20",
        "technical-grid overflow-hidden",
      ].join(" ")}
    >
      <Coordinates className="left-4 sm:left-8 lg:left-10" text="40.7128° N, 74.0060° W  //  EST. 2024" />
      <div className="hidden md:flex absolute top-32 lg:top-40 right-4 sm:right-8 lg:right-10 gap-2 sm:gap-3 label-caps text-on-surface-variant opacity-40 text-[10px]">
        <span>[ SYSTEM READY ]</span>
        <span>[ V.1.0.4 ]</span>
      </div>

      <div className="text-center max-w-4xl sm:max-w-5xl lg:max-w-6xl w-full px-2">
        <span
          className="label-caps text-pulse mb-4 sm:mb-6 lg:mb-8 block reveal text-xs sm:text-sm"
          data-revealed="true"
        >
          Atelier of Digital Engineering
        </span>

        <h1
          className="display-xl text-foreground uppercase mb-6 sm:mb-8 lg:mb-10 text-balance reveal leading-[0.9] sm:leading-[0.95]"
          data-revealed="true"
          style={{ transitionDelay: "80ms" }}
        >
          crafting digital<br className="hidden sm:block" /> elegance.
        </h1>

        <p
          className="body-lg text-on-surface-variant max-w-xs sm:max-w-md lg:max-w-xl mx-auto mb-8 sm:mb-10 lg:mb-14 text-balance reveal text-sm sm:text-base lg:text-lg"
          data-revealed="true"
          style={{ transitionDelay: "160ms" }}
        >
          We engineer immersive digital experiences for world-class brands through
          technical mastery and intentional silence.
        </p>

        <div
          className="flex flex-col items-center gap-12 sm:gap-16 lg:gap-20 reveal"
          data-revealed="true"
          style={{ transitionDelay: "240ms" }}
        >
          <a
            href="#work"
            className="crimson-glow bg-foreground text-background label-caps px-8 sm:px-10 lg:px-12 py-3 sm:py-4 lg:py-5 hover:bg-foreground/95 transition-all duration-300 focus-ring text-sm sm:text-base min-h-[44px] sm:min-h-[48px] flex items-center justify-center"
          >
            Explore the Work
          </a>

          <a
            href="#work"
            className="flex flex-col items-center gap-2 sm:gap-3 opacity-60 hover:opacity-100 transition-opacity group"
          >
            <span className="label-caps text-[9px] sm:text-[10px] group-hover:text-foreground transition-colors">Scroll to Discover</span>
            <div className="w-px h-12 sm:h-16 lg:h-20 bg-gradient-to-b from-foreground to-transparent scroll-pulse" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Coordinates({ className, text }: { className?: string; text: string }) {
  return (
    <div
      aria-hidden="true"
      className={`hidden lg:block absolute top-40 label-caps text-on-surface-variant opacity-40 ${className ?? ""}`}
    >
      {text}
    </div>
  );
}
