/**
 * Performance optimization utilities
 * Provides reduced motion detection and performance-aware animations
 */
import { useState, useEffect } from 'react';

export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

export function usePerformanceMode() {
  const [isLowEndDevice, setIsLowEndDevice] = useState(false);

  useEffect(() => {
    // Simple device performance detection
    const checkPerformance = () => {
      const connection = (navigator as any).connection;
      const memory = (navigator as any).deviceMemory;
      const cores = navigator.hardwareConcurrency;

      // Consider it low-end if:
      // - Less than 4 CPU cores
      // - Less than 4GB RAM
      // - Slow connection (if available)
      const isLowEnd = 
        (cores && cores < 4) ||
        (memory && memory < 4) ||
        (connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g'));

      setIsLowEndDevice(isLowEnd);
    };

    checkPerformance();
  }, []);

  return isLowEndDevice;
}

export function useOptimizedAnimation() {
  const reducedMotion = useReducedMotion();
  const lowEndDevice = usePerformanceMode();

  return {
    shouldAnimate: !reducedMotion && !lowEndDevice,
    animationDuration: lowEndDevice ? 'fast' : 'normal',
    reducedMotion,
    lowEndDevice,
  };
}
