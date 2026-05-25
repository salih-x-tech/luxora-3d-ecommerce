import { useEffect } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";

/**
 * Hook for scroll-triggered animations using Framer Motion's useInView
 */
export function useScrollAnimation(options = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-80px",
    ...options,
  });
  return { ref, isInView };
}

/**
 * Apply theme class on mount from persisted store
 */
export function useThemeInit() {
  useEffect(() => {
    const stored = localStorage.getItem("luxora-store");
    if (stored) {
      try {
        const { state } = JSON.parse(stored);
        if (state?.theme === "light") {
          document.documentElement.classList.add("light");
        }
      } catch {
        /* ignore parse errors */
      }
    }
  }, []);
}
