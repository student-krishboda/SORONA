import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

const SmoothScroll = ({ children }) => {
  const lenisRef = useRef(null);
  const rafRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    // Initialize Lenis with a slight delay to ensure DOM is ready
    const initLenis = () => {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      });

      lenisRef.current = lenis;

      // Animation loop
      function raf(time) {
        lenis.raf(time);
        rafRef.current = requestAnimationFrame(raf);
      }

      rafRef.current = requestAnimationFrame(raf);

      // Robust resize handling
      const resizeObserver = new ResizeObserver(() => {
        lenis.resize();
      });
      resizeObserver.observe(document.body);

      // Trigger initial resize
      lenis.resize();

      return resizeObserver;
    };

    let observer;
    const timeoutId = setTimeout(() => {
      observer = initLenis();
    }, 100);

    // Cleanup
    return () => {
      clearTimeout(timeoutId);
      if (observer) observer.disconnect();
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  // Sync Lenis with route and filter changes
  useEffect(() => {
    if (lenisRef.current) {
      // Only scroll to top on actual page change, not just filter changes
      const isNewPage = location.pathname !== lastPathname.current;
      if (isNewPage) {
        lenisRef.current.scrollTo(0, { immediate: true });
        lastPathname.current = location.pathname;
      }
      
      // Always resize when anything changes
      setTimeout(() => {
        lenisRef.current?.resize();
      }, 150);
    }
  }, [location.pathname, location.search]);

  const lastPathname = useRef(location.pathname);

  return <>{children}</>;
};

export default SmoothScroll;
