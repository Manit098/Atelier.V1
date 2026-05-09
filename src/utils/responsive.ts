/**
 * Responsive utility functions for better mobile experience
 * Provides viewport detection and responsive helpers
 */

export type Breakpoint = 'mobile' | 'tablet' | 'desktop' | 'wide';

export const breakpoints = {
  mobile: 0,
  tablet: 768,
  desktop: 1024,
  wide: 1440,
} as const;

export function getBreakpoint(width: number): Breakpoint {
  if (width < breakpoints.tablet) return 'mobile';
  if (width < breakpoints.desktop) return 'tablet';
  if (width < breakpoints.wide) return 'desktop';
  return 'wide';
}

export function isMobile(width: number): boolean {
  return width < breakpoints.tablet;
}

export function isTablet(width: number): boolean {
  return width >= breakpoints.tablet && width < breakpoints.desktop;
}

export function isDesktop(width: number): boolean {
  return width >= breakpoints.desktop;
}

/**
 * Touch-friendly spacing based on viewport size
 */
export function getTouchSpacing(breakpoint: Breakpoint) {
  switch (breakpoint) {
    case 'mobile':
      return {
        button: 'px-4 py-3',
        card: 'p-4',
        section: 'px-4 py-8',
      };
    case 'tablet':
      return {
        button: 'px-6 py-3',
        card: 'p-6',
        section: 'px-6 py-12',
      };
    case 'desktop':
    case 'wide':
      return {
        button: 'px-8 py-4',
        card: 'p-8',
        section: 'px-8 py-16',
      };
  }
}

/**
 * Responsive typography sizes
 */
export function getResponsiveTypography(breakpoint: Breakpoint) {
  switch (breakpoint) {
    case 'mobile':
      return {
        display: 'text-3xl sm:text-4xl',
        headline: 'text-2xl sm:text-3xl',
        body: 'text-sm sm:text-base',
        label: 'text-xs',
      };
    case 'tablet':
      return {
        display: 'text-4xl md:text-5xl',
        headline: 'text-3xl md:text-4xl',
        body: 'text-base',
        label: 'text-xs sm:text-sm',
      };
    case 'desktop':
    case 'wide':
      return {
        display: 'text-5xl lg:text-6xl xl:text-7xl',
        headline: 'text-4xl lg:text-5xl',
        body: 'text-base lg:text-lg',
        label: 'text-sm',
      };
  }
}
