import { useEffect, useRef, useState } from "react";

const INTERACTIVE =
  "a, button, [role='button'], input, select, textarea, label, .cursor-pointer, summary";

/** Windows-style default arrow (tip at top-left) */
function ArrowIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      className="cursor-arrow-svg"
      aria-hidden
    >
      <path
        d="M6 3L6 22.5L10.2 17.8L14.2 25.5L17.5 23.8L13.5 16.2H20.5L6 3Z"
        fill="#fff"
        stroke="#0a0a0f"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Pointer hand for links & buttons */
function HandIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      className="cursor-arrow-svg"
      aria-hidden
    >
      <path
        d="M9.5 4.5V11H8.5V8c0-1.1.9-2 2-2 .6 0 1.1.3 1.4.7V11h1V6.5c0-1.1.9-2 2-2s2 .9 2 2V11h1V7.5c0-1.1.9-2 2-2s2 .9 2 2v7.2c0 2.5-1.5 4.8-3.8 5.8l-4.2 1.9-3.5-6.2V4.5h-1.4Z"
        fill="#fff"
        stroke="#0a0a0f"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Smooth system-style arrow cursor (desktop, fine pointer only)
 */
export default function AnimatedCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hand, setHand] = useState(false);
  const [visible, setVisible] = useState(false);
  const cursorRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor");

    const lerp = 0.18;

    const tick = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * lerp;
      pos.current.y += (mouse.current.y - pos.current.y) * lerp;
      const el = cursorRef.current;
      if (el) {
        el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
    };

    const onEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };
    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const onOver = (e) => {
      const target = e.target;
      if (target instanceof Element && target.closest(INTERACTIVE)) {
        setHand(true);
      }
    };

    const onOut = (e) => {
      const related = e.relatedTarget;
      if (related instanceof Element && related.closest(INTERACTIVE)) return;
      setHand(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor-dot ${visible ? "is-visible" : ""} ${hand ? "is-hand" : ""}`}
      style={{ transform: "translate3d(0px, 0px, 0)" }}
      aria-hidden
    >
      {hand ? <HandIcon /> : <ArrowIcon />}
    </div>
  );
}
