"use client";

import { useEffect, useRef, useState } from "react";

export default function CursorHourglass() {
  const hourglassRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updatePosition = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }

      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = window.requestAnimationFrame(() => {
        hourglassRef.current?.style.setProperty(
          "transform",
          `translate3d(${event.clientX + 18}px, ${event.clientY + 18}px, 0)`,
        );
        setIsVisible(true);
      });
    };

    window.addEventListener("pointermove", updatePosition);

    return () => {
      window.removeEventListener("pointermove", updatePosition);

      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={hourglassRef}
      className={`pointer-events-none fixed left-0 top-0 z-0 hidden text-white transition-opacity duration-200 md:block ${
        isVisible ? "opacity-80" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="size-10" fill="none">
        <path d="M12 6h24M12 42h24" stroke="currentColor" strokeWidth="2" />
        <path
          d="M15 6c0 9 3.25 12.5 9 18-5.75 5.5-9 9-9 18M33 6c0 9-3.25 12.5-9 18 5.75 5.5 9 9 9 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M19 10h10l-5 8zM19 38h10l-5-8z" fill="currentColor" />
      </svg>
    </div>
  );
}
