import { PROJECTS, type Project } from "@/data/site";
import { useReveal } from "@/hooks/use-reveal";

export function Work() {
  return (
    <section
      id="work"
      className="py-24 sm:py-32 md:py-40 px-5 sm:px-8 md:px-20 max-w-7xl mx-auto scroll-mt-24"
    >
      <header className="flex flex-col md:flex-row justify-between md:items-end mb-12 sm:mb-20 gap-6 md:gap-8">
        <div>
          <span className="label-caps text-pulse mb-3 sm:mb-4 block">Portfolio</span>
          <h2 className="headline-lg text-foreground uppercase">Featured Work</h2>
        </div>
        <div className="label-caps text-on-surface-variant opacity-50">
          Latest Releases / 2024
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.num} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const ref = useReveal<HTMLElement>();

  return (
    <article
      ref={ref}
      data-revealed="false"
      className={[
        "reveal group relative overflow-hidden bg-surface-low",
        "focus-within:ring-2 focus-within:ring-pulse",
        "transition-all duration-300 hover:shadow-2xl hover:shadow-black/20",
        "cursor-pointer",
        project.span,
        project.aspect,
        project.offset ?? "",
      ].join(" ")}
    >
      <img
        src={project.image}
        alt={`${project.title} — ${project.category.toLowerCase()}`}
        loading="lazy"
        decoding="async"
        className={[
          "absolute inset-0 w-full h-full object-cover",
          "opacity-70 md:opacity-60",
          "group-hover:opacity-100 group-hover:scale-105",
          "transition-all duration-700 ease-out",
        ].join(" ")}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent md:from-background/90 md:via-background/30" />

      <div className="absolute inset-0 p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-between pointer-events-none">
        <div className="flex items-start justify-between gap-2">
          <span className="label-caps text-foreground text-xs sm:text-sm">
            {project.num} / {project.category.toUpperCase()}
          </span>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-pulse text-sm">→</span>
          </div>
        </div>
        <div className="space-y-2 sm:space-y-3">
          <h3 className="headline-md text-foreground uppercase leading-tight">
            {project.title}
          </h3>
          <p
            className={[
              "body-md text-on-surface-variant max-w-md text-sm sm:text-base",
              "opacity-80 md:opacity-0 md:translate-y-2",
              "group-hover:opacity-100 md:group-hover:opacity-100 md:group-hover:translate-y-0",
              "transition-all duration-500 ease-out",
            ].join(" ")}
          >
            {project.description}
          </p>
        </div>
      </div>

      <a
        href="#"
        className="absolute inset-0 focus-ring"
        aria-label={`View ${project.title} case study`}
      >
        <span className="sr-only">View case study</span>
      </a>
    </article>
  );
}
