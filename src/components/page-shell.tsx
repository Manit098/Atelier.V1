import type { ReactNode } from "react";
import { Footer } from "@/components/sections/footer";
import { Nav } from "@/components/sections/nav";

/**
 * Single layout for non-home pages. Keeps Nav/Footer wiring out of every route
 * file and gives us one place to enforce dark-bg + skip-link a11y.
 */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      <a
        href="#page-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-foreground focus:text-background focus:px-4 focus:py-2 focus:label-caps"
      >
        Skip to content
      </a>
      <Nav />
      <div id="page-content">{children}</div>
      <Footer />
    </main>
  );
}
