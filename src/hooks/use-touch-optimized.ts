/**
 * Touch-optimized interactions for mobile devices
 * Provides better touch targets and gesture handling
 */
import { useEffect, useState } from 'react';

export function useTouchOptimized() {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const checkTouch = () => {
      setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };

    checkTouch();
    window.addEventListener('touchstart', checkTouch, { once: true });
    
    return () => {
      window.removeEventListener('touchstart', checkTouch);
    };
  }, []);

  return {
    isTouch,
    touchProps: isTouch ? {
      role: 'button',
      tabIndex: 0,
    } : {},
    // Larger touch targets for mobile
    touchTargetClass: isTouch ? 'min-h-[44px] min-w-[44px]' : '',
  };
}
