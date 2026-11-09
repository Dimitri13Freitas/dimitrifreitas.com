"use client";

import React, { useRef, useEffect, ReactNode } from "react";

interface InteractiveBackgroundProps {
  children: ReactNode;
}

export function InteractiveBackground({
  children,
}: InteractiveBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      container.style.setProperty("--mouse-x", `${x}px`);
      container.style.setProperty("--mouse-y", `${y}px`);
      container.style.setProperty("--glow-opacity", "1");
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    const container = containerRef.current;
    if (!container) return;

    rafRef.current = requestAnimationFrame(() => {
      container.style.setProperty("--glow-opacity", "0");
    });
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="h-[100vh] flex overflow-hidden bg-white-dark relative dotted-bg-container "
    >
      <div
        className="absolute inset-0 pointer-events-none dotted-bg-base z-0"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 pointer-events-none dotted-bg-glow z-0"
        aria-hidden="true"
      />

      {children}
    </div>
  );
}
