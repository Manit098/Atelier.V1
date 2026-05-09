import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { NAV, type NavItem } from "@/data/site";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { useScrolled } from "@/hooks/use-scrolled";
import { useTouchOptimized } from "@/hooks/use-touch-optimized";

export function Nav() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { isTouch, touchTargetClass } = useTouchOptimized();

  useBodyScrollLock(open);
  const close = () => setOpen(false);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        close();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [open, close]);

  return (
    <>
      <nav
        aria-label="Primary"
        className={[
          "fixed left-1/2 -translate-x-1/2 z-50",
          "top-3 sm:top-6",
          "w-[calc(100%-1.5rem)] sm:w-[95%] max-w-6xl",
          "glass flex items-center justify-between",
          "pl-4 sm:pl-6 pr-2 sm:pr-3 py-2.5 sm:py-3",
          "transition-shadow duration-500",
          scrolled ? "shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]" : "",
        ].join(" ")}
      >
        <Link
          to="/"
          className="font-display font-bold tracking-tight text-foreground text-base sm:text-lg shrink-0"
        >
          ATELIER<span className="text-pulse">.</span>V1
        </Link>

        <ul className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV.map((item) => (
            <li key={item.label}>
              <NavAnchor item={item} active={isActive(item, pathname)} />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link
            to="/contact"
            className="hidden sm:inline-flex bg-foreground text-background label-caps px-4 sm:px-5 py-2.5 sm:py-3 hover:bg-pulse hover:text-foreground transition-colors duration-300 focus-ring"
          >
            Start Project
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`md:hidden inline-flex items-center justify-center w-12 h-12 text-foreground focus-ring ${touchTargetClass} transition-colors ${open ? 'bg-pulse/10' : 'hover:bg-surface-low'}`}
          >
            <span className="sr-only">Menu</span>
            <span className={`burger ${open ? "is-open" : ""}`} aria-hidden="true">
              <span /><span /><span />
            </span>
          </button>
        </div>
      </nav>

      <MobileMenu open={open} onClose={close} pathname={pathname} />
    </>
  );
}

function isActive(item: NavItem, pathname: string) {
  if (item.href.startsWith("/#")) return pathname === "/";
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function NavAnchor({ item, active }: { item: NavItem; active: boolean }) {
  const className = [
    "nav-link label-caps focus-ring transition-colors duration-300",
    active ? "text-foreground" : "text-on-surface-variant hover:text-foreground",
  ].join(" ");

  // Hash-targeted home links use a plain <a> so the browser handles the scroll.
  if (item.href.startsWith("/#")) {
    return <a href={item.href} className={className} data-active={active}>{item.label}</a>;
  }
  return (
    <Link to={item.href} className={className} data-active={active}>
      {item.label}
    </Link>
  );
}

function MobileMenu({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      className={[
        "md:hidden fixed inset-0 z-40 transition-all duration-300",
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
      ].join(" ")}
    >
      <div
        className="absolute inset-0 bg-background/95 backdrop-blur-xl"
        onClick={onClose}
      />
      <div className="relative h-full flex flex-col px-6 pt-28 pb-10 overflow-y-auto">
        <ul className="flex flex-col gap-2">
          {NAV.map((item, i) => {
            const active = isActive(item, pathname);
            const className = [
              "block font-display font-bold uppercase tracking-tight text-5xl",
              active ? "text-pulse" : "text-foreground hover:text-pulse",
              "transition-colors py-4 reveal min-h-[52px] flex items-center",
              "border-b border-surface-low/50 last:border-b-0",
            ].join(" ");
            const style = { transitionDelay: open ? `${80 + i * 60}ms` : "0ms" };

            return (
              <li key={item.label}>
                {item.href.startsWith("/#") ? (
                  <a
                    href={item.href}
                    onClick={onClose}
                    className={className}
                    data-revealed={open ? "true" : "false"}
                    style={style}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    to={item.href}
                    onClick={onClose}
                    className={className}
                    data-revealed={open ? "true" : "false"}
                    style={style}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-auto flex flex-col gap-6">
          <Link
            to="/contact"
            onClick={onClose}
            className="bg-foreground text-background label-caps px-6 py-5 text-center hover:bg-pulse hover:text-foreground transition-colors"
          >
            Start a Project
          </Link>
          <div className="label-caps text-on-surface-variant opacity-60 flex justify-between">
            <span>EST. 2024</span>
            <span>NYC / BER / TYO</span>
          </div>
        </div>
      </div>
    </div>
  );
}
