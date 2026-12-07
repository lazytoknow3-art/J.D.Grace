import { useEffect, useRef, useState } from 'react';

/**
 * Hook to detect if an element is in viewport
 */
export function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (!options.repeat) observer.disconnect();
      } else if (options.repeat) {
        setInView(false);
      }
    }, {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || '0px',
    });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin, options.repeat]);

  return [ref, inView];
}

/**
 * Hook to animate a counter
 */
export function useCounter(end, duration = 2000, inView = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * end));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, inView]);

  return count;
}

/**
 * Hook to detect reduced motion preference
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

/**
 * Hook to detect mobile screen
 */
export function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [breakpoint]);

  return isMobile;
}

/**
 * Hook for AR support detection
 */
export function useARSupport() {
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    // Check WebXR
    if (navigator.xr) {
      navigator.xr.isSessionSupported?.('immersive-ar').then(setSupported).catch(() => {});
    }
    // Check iOS Quick Look
    const a = document.createElement('a');
    if (a.relList?.supports?.('ar')) {
      setSupported(true);
    }
    // Check Android Scene Viewer
    const isAndroid = /android/i.test(navigator.userAgent);
    if (isAndroid) setSupported(true);
  }, []);

  return supported;
}

