import { createFileRoute } from "@tanstack/react-router";
import aether from "@/assets/project-aether.jpg";
import {
  FinalCTA,
  Footer,
  Hero,
  Nav,
  Process,
  Services,
  Testimonial,
  Ticker,
  Work,
} from "@/components/sections";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "ATELIER.V1 — Engineering digital elegance" },
      {
        name: "description",
        content:
          "An elite engineering atelier crafting immersive digital experiences for world-class brands through technical mastery and intentional silence.",
      },
      { property: "og:title", content: "ATELIER.V1 — Engineering digital elegance" },
      {
        property: "og:description",
        content:
          "Brutalist luxury digital studio. Strategy, product design, and engineering for world-class brands.",
      },
      { property: "og:image", content: aether },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: aether },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover",
      },
      { name: "theme-color", content: "#050505" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap",
      },
    ],
  }),
});

function HomePage() {
  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-foreground focus:text-background focus:px-4 focus:py-2 focus:label-caps"
      >
        Skip to content
      </a>
      <Nav />
      <Hero />
      <Ticker />
      <Work />
      <Services />
      <Process />
      <Testimonial />
      <FinalCTA />
      <Footer />
    </main>
  );
}
