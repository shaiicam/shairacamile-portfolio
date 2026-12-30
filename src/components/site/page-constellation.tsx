import { useEffect, useRef } from "react";
import { startConstellation } from "@/lib/constellation";

/** Page-wide hover constellation: a small cluster of linked dots follows the cursor anywhere on the page. */
export function PageConstellation() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => (ref.current ? startConstellation(ref.current, { page: true }) : undefined), []);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 60, pointerEvents: "none", color: "var(--pf-accent-text)" }}
    />
  );
}
