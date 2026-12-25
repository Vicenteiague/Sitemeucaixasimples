import { useEffect, useState } from 'react';
import { computeParallaxOffset } from '../utils/motion';

export function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReduced;
}

export function useIsDesktopPointer(): boolean {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mqDesktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    setIsDesktop(mqDesktop.matches);

    const handleChange = () => {
      setIsDesktop(mqDesktop.matches);
    };

    mqDesktop.addEventListener('change', handleChange);
    return () => mqDesktop.removeEventListener('change', handleChange);
  }, []);

  return isDesktop;
}

export function useParallax(factor = 0.05, maxOffset = 28): number {
  const prefersReduced = usePrefersReducedMotion();
  const isDesktop = useIsDesktopPointer();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (prefersReduced || !isDesktop || typeof window === 'undefined') {
      setOffset(0);
      return;
    }

    let rafId = 0;

    const updateOffset = () => {
      rafId = 0;
      setOffset(computeParallaxOffset(window.scrollY, factor, maxOffset));
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateOffset);
      }
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [factor, maxOffset, isDesktop, prefersReduced]);

  return offset;
}
