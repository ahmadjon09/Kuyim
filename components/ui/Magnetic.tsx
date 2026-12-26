"use client";

import { useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/utils";

// Magnit tugma: sichqoncha yaqinlashganda ozgina tortiladi (touch qurilmalarda o'chirilgan).
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / r.width;
    const y = (e.clientY - r.top - r.height / 2) / r.height;
    el.style.transform = `translate(${x * 8}px, ${y * 8}px)`;
  }
  function onLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={className}
      style={{ transition: "transform .25s cubic-bezier(.22,1,.36,1)" }}
    >
      {children}
    </div>
  );
}
