/**
 * Static site content. Kept declarative and typed so sections stay dumb.
 * Anything copy-related lives here; components only handle presentation.
 */
import aether from "@/assets/project-aether.jpg";
import virtue from "@/assets/project-virtue.jpg";
import nexus from "@/assets/project-nexus.jpg";

export type NavItem = Readonly<{ label: string; href: string }>;

export const NAV: readonly NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
] as const;

export type TickerItem = Readonly<{ label: string; meta?: string }>;

/** Top row — accolades. Reads as an editorial credits line. */
export const TICKER_PRIMARY: readonly TickerItem[] = [
  { label: "Awwwards", meta: "Site of the Day · 03" },
  { label: "FWA", meta: "Notable" },
  { label: "CSS Design Awards", meta: "Best UI · 2024" },
  { label: "Behance", meta: "Featured" },
  { label: "Type Directors Club", meta: "Certificate of Excellence" },
  { label: "Brand New", meta: "Noted" },
] as const;

/** Bottom row — operational telemetry. Counter-scrolls for visual tension. */
export const TICKER_SECONDARY: readonly TickerItem[] = [
  { label: "NYC", meta: "40.7128° N" },
  { label: "BER", meta: "52.5200° N" },
  { label: "TYO", meta: "35.6762° N" },
  { label: "LDN", meta: "51.5072° N" },
  { label: "Atelier", meta: "Independent since 2024" },
  { label: "Booking", meta: "Q3 / Q4 — Limited" },
] as const;

export type Project = Readonly<{
  num: string;
  category: string;
  title: string;
  description: string;
  image: string;
  /** Tailwind column-span for the 12-col grid. */
  span: string;
  /** Tailwind aspect ratios, comma-separated by breakpoint. */
  aspect: string;
  offset?: string;
}>;

export const PROJECTS: readonly Project[] = [
  {
    num: "01",
    category: "Branding & Product",
    title: "Aether OS",
    description: "A next-generation spatial operating system for creative high-performers.",
    image: aether,
    span: "md:col-span-8",
    aspect: "aspect-[4/5] sm:aspect-[16/10] md:aspect-[16/9]",
  },
  {
    num: "02",
    category: "Automotive UI",
    title: "Virtue Auto",
    description: "Reimagining the driving experience through tactile engineering.",
    image: virtue,
    span: "md:col-span-4",
    aspect: "aspect-[4/5]",
    offset: "md:mt-24",
  },
  {
    num: "03",
    category: "Scientific Tooling",
    title: "Nexus Labs",
    description: "Accelerating discovery with high-fidelity visualization software.",
    image: nexus,
    span: "md:col-span-12",
    aspect: "aspect-[4/5] sm:aspect-[16/9] md:aspect-[21/9]",
  },
] as const;

export type Service = Readonly<{ num: string; title: string; description: string }>;

export const SERVICES: readonly Service[] = [
  {
    num: "01",
    title: "Strategy",
    description:
      "Product audits, ecosystem mapping, and high-level technical roadmapping for digital transformations.",
  },
  {
    num: "02",
    title: "Product Design",
    description:
      "Iterative prototyping, high-fidelity visual design, and user-centric experience engineering.",
  },
  {
    num: "03",
    title: "Engineering",
    description:
      "Bespoke frontend development, complex backend systems, and performance optimization for elite products.",
  },
] as const;

export type ProcessStep = Readonly<{
  num: string;
  title: string;
  description: string;
  filled?: boolean;
}>;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    num: "1",
    title: "Discovery",
    description:
      "Deep immersion into the technical constraints and brand aspirations of your project.",
    filled: true,
  },
  {
    num: "2",
    title: "Synthesis",
    description:
      "Mapping the digital architecture and defining the aesthetic soul of the product.",
  },
  {
    num: "3",
    title: "Manifesto",
    description:
      "The final execution: a meticulously engineered digital asset ready for scale.",
  },
] as const;

export type FooterLink = Readonly<{ label: string; href: string; external?: boolean }>;
export type FooterColumn = Readonly<{ heading: string; links: readonly FooterLink[] }>;

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    heading: "Social",
    links: [
      { label: "Instagram", href: "https://instagram.com", external: true },
      { label: "LinkedIn", href: "https://linkedin.com", external: true },
      { label: "Twitter", href: "https://twitter.com", external: true },
      { label: "Bento", href: "https://bento.me", external: true },
    ],
  },
  {
    heading: "Studio",
    links: [
      { label: "Work", href: "/#work" },
      { label: "Services", href: "/services" },
      { label: "Process", href: "/process" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Index",
    links: [
      { label: "About", href: "/about" },
      { label: "Manifesto", href: "/about" },
      { label: "Journal", href: "/#work" },
    ],
  },
] as const;

export const LOCATIONS = ["New York", "Berlin", "Tokyo", "London"] as const;
