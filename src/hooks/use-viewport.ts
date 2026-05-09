/**
 * Viewport management hook for responsive design
 * Provides current viewport information and breakpoint detection
 */
import { useState, useEffect } from 'react';
import { getBreakpoint, isMobile, isTablet, isDesktop, type Breakpoint } from '@/utils/responsive';

export function useViewport() {
  const [viewport, setViewport] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    height: typeof window !== 'undefined' ? window.innerHeight : 768,
    breakpoint: typeof window !== 'undefined' ? getBreakpoint(window.innerWidth) : 'desktop' as Breakpoint,
  });

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const breakpoint = getBreakpoint(width);

      setViewport({ width, height, breakpoint });
    };

    // Initial check
    handleResize();

    // Add resize listener with debouncing
    let timeoutId: NodeJS.Timeout;
    const debouncedResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleResize, 100);
    };

    window.addEventListener('resize', debouncedResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.removeEventListener('resize', debouncedResize);
      window.removeEventListener('orientationchange', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  return {
    ...viewport,
    isMobile: isMobile(viewport.width),
    isTablet: isTablet(viewport.width),
    isDesktop: isDesktop(viewport.width),
    isWide: viewport.breakpoint === 'wide',
  };
}
