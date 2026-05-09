import { Link } from "@tanstack/react-router";
import { FOOTER_COLUMNS, type FooterLink } from "@/data/site";

function FooterAnchor({ link }: { link: FooterLink }) {
  const className =
    "font-display text-sm sm:text-base text-foreground hover:text-pulse transition-colors duration-300 focus-ring";
  if (link.external) {
    return (
      <a href={link.href} className={className} target="_blank" rel="noreferrer noopener">
        {link.label}
      </a>
    );
  }
  if (link.href.startsWith("/#")) {
    return <a href={link.href} className={className}>{link.label}</a>;
  }
  return <Link to={link.href} className={className}>{link.label}</Link>;
}

export function Footer() {
  return (
    <footer className="bg-surface-lowest border-t border-white/5 pt-20 sm:pt-32 pb-10 px-5 sm:px-8 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 sm:gap-16 mb-16 sm:mb-24">
          <div className="max-w-xs">
            <div className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-foreground mb-4 sm:mb-6">
              ATELIER<span className="text-pulse">.</span>V1
            </div>
            <p className="body-md text-on-surface-variant">
              An elite engineering atelier dedicated to the craft of digital product
              design.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 sm:gap-12 lg:gap-20 w-full lg:w-auto">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="flex flex-col gap-3 sm:gap-4">
                <span className="label-caps text-on-surface-variant opacity-60">
                  {column.heading}
                </span>
                {column.links.map((link) => (
                  <FooterAnchor key={link.label} link={link} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
          <small className="font-display tracking-tight text-on-surface-variant opacity-60 text-[10px] sm:text-xs text-center md:text-left">
            © 2024 ATELIER ENGINEERING. ALL RIGHTS RESERVED.
          </small>
          <nav aria-label="Legal" className="flex gap-6 sm:gap-8">
            <a
              href="#"
              className="label-caps text-on-surface-variant hover:text-foreground transition-colors focus-ring"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="label-caps text-on-surface-variant hover:text-foreground transition-colors focus-ring"
            >
              Terms of Service
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
