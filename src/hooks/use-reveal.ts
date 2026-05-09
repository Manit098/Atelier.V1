import { useEffect, useRef } from "react";

type Options = {
  threshold?: number;
  rootMargin?: string;
  /** When true, only fire once per element (default). */
  once?: boolean;
};

/**
 * Marks an element with `data-revealed="true"` the first time it enters the
 * viewport. Pair with the `.reveal` utility in styles.css for the transition.
 */
export function useReveal<T extends HTMLElement = HTMLElement>({
  threshold = 0.12,
  rootMargin = "0px 0px -8% 0px",
  once = true,
}: Options = {}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      el.dataset.revealed = "true";
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            target.dataset.revealed = "true";
            if (once) io.unobserve(target);
          } else if (!once) {
            target.dataset.revealed = "false";
          }
        }
      },
      { threshold, rootMargin },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin, once]);

  return ref;
}
