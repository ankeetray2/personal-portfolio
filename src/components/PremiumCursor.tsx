import React, { useEffect, useRef, useState } from "react";

interface PremiumCursorProps {
  theme?: "light" | "dark";
}

export default function PremiumCursor({ theme }: PremiumCursorProps) {
  const [isRendered, setIsRendered] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [localTheme, setLocalTheme] = useState<"light" | "dark">("light");

  const isDark = localTheme === "dark";

  // Position coordinates maintained in refs to prevent React re-renders
  const mouseRef = useRef({ x: 0, y: 0 });
  const coreRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const prevCoreRef = useRef({ x: 0, y: 0 });
  const prevRingRef = useRef({ x: 0, y: 0 });

  const hasMovedRef = useRef(false);

  // Synchronize with reactive prop
  useEffect(() => {
    if (theme) {
      setLocalTheme(theme);
    }
  }, [theme]);

  useEffect(() => {
    // Detect dark theme and dynamically update styling as a robust fallback
    const checkTheme = () => {
      const activeTheme = document.documentElement.getAttribute("data-theme") || "light";
      setLocalTheme(activeTheme as "light" | "dark");
    };
    checkTheme();

    const themeObserver = new MutationObserver(checkTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });

    return () => themeObserver.disconnect();
  }, []);

  useEffect(() => {
    // Media query checks to disable cursor on mobile, touch devices, and prefers-reduced-motion
    const isTouch = 
      "ontouchstart" in window || 
      navigator.maxTouchPoints > 0 || 
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(max-width: 768px)").matches;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouch || prefersReduced) {
      setIsRendered(false);
      return;
    }

    setIsRendered(true);

    // Add CSS rule to hide default cursor on desktop when component is active
    document.body.classList.add("custom-cursor-active");

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };

      if (!hasMovedRef.current) {
        hasMovedRef.current = true;
        // Initialize prev positions on first mouse move to prevent jump from 0,0
        prevCoreRef.current = { x: e.clientX, y: e.clientY };
        prevRingRef.current = { x: e.clientX, y: e.clientY };

        if (containerRef.current) {
          containerRef.current.style.opacity = "1";
        }
      }
    };

    // Track hovered elements via high performance event delegation
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const hoverSelector = "a, button, [role='button'], input, select, textarea, .glass-panel, .premium-card, [data-cursor-hover], .clickable-card";
      if (target.closest(hoverSelector)) {
        setIsHovered(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const hoverSelector = "a, button, [role='button'], input, select, textarea, .glass-panel, .premium-card, [data-cursor-hover], .clickable-card";
      if (target.closest(hoverSelector)) {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mouseout", handleMouseOut, { passive: true });

    let animationFrameId: number;

    // Fast and smooth animation loop with pure Lerp logic
    const tick = () => {
      if (!hasMovedRef.current) {
        animationFrameId = requestAnimationFrame(tick);
        return;
      }

      // Smooth custom damping variables for comfortable physics lag
      const coreSpeed = 0.16;
      const ringSpeed = 0.10;

      const targetX = mouseRef.current.x;
      const targetY = mouseRef.current.y;

      // Calculate Lerp positions
      prevCoreRef.current.x += (targetX - prevCoreRef.current.x) * coreSpeed;
      prevCoreRef.current.y += (targetY - prevCoreRef.current.y) * coreSpeed;

      prevRingRef.current.x += (targetX - prevRingRef.current.x) * ringSpeed;
      prevRingRef.current.y += (targetY - prevRingRef.current.y) * ringSpeed;

      // Apply 3D transforms on GPU accelerated layers to ensure flawless execution
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${prevCoreRef.current.x}px, ${prevCoreRef.current.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${prevRingRef.current.x}px, ${prevRingRef.current.y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!isRendered) return null;

  // Choose premium dynamic theme colors with maximum contrast and brand-specific premium feel
  const coreColor = isDark ? "#00E5CC" : "#006B6B"; // Electric high-contrast turquoise in dark, elegant forest teal in light
  // Precise thin borders ensure visibility on contrasting interactive backgrounds
  const coreBorder = isDark ? "1px solid rgba(4, 6, 10, 0.4)" : "1px solid rgba(247, 241, 232, 0.6)";
  
  // Custom concentric circle with 0.4 opacity border as requested
  const ringBorder = isDark ? "1.5px solid rgba(0, 229, 204, 0.40)" : "1.5px solid rgba(0, 107, 107, 0.40)";
  const shadowColor = isDark ? "0 0 8px rgba(0, 229, 204, 0.4)" : "none";

  return (
    <div
      ref={containerRef}
      id="premium-ambient-cursor-system"
      style={{
        mixBlendMode: isDark ? "screen" : "multiply",
      }}
      className="fixed inset-0 pointer-events-none z-[99999] opacity-0 transition-opacity duration-[400ms] select-none"
    >
      {/* Big Concentric Circle (with 0.4 opacity, transparent background) */}
      <div
        ref={ringRef}
        style={{
          width: "42px",
          height: "42px",
          border: ringBorder,
          backgroundColor: "transparent",
          marginTop: "-21px",
          marginLeft: "-21px",
        }}
        className={`absolute rounded-full top-0 left-0 transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] origin-center will-change-transform ${
          isHovered ? "scale-[1.65]" : "scale-100"
        }`}
      />

      {/* Small Core Dot */}
      <div
        ref={coreRef}
        style={{
          width: "8px",
          height: "8px",
          backgroundColor: coreColor,
          border: coreBorder,
          boxShadow: shadowColor,
          marginTop: "-4px",
          marginLeft: "-4px",
        }}
        className={`absolute rounded-full top-0 left-0 transition-transform duration-300 ease-out origin-center will-change-transform ${
          isHovered ? "scale-125" : "scale-100"
        }`}
      />
    </div>
  );
}
