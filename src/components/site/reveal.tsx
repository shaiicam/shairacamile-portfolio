import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/** Fades + slides its children up the first time they scroll into view. */
export function Reveal({
  as: Tag = "div",
  className = "",
  children,
  ...rest
}: { as?: ElementType; className?: string; children: ReactNode } & Record<string, unknown>) {
  const ref = useRef<HTMLElement | null>(null);
  // Dev tools can inject their own ref prop; forward it without losing ours.
  const { ref: outerRef, ...props } = rest as { ref?: unknown } & Record<string, unknown>;
  const setRef = (node: HTMLElement | null) => {
    ref.current = node;
    if (typeof outerRef === "function") outerRef(node);
    else if (outerRef && typeof outerRef === "object") (outerRef as { current: unknown }).current = node;
  };
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const inView = () => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.92 && r.bottom > 0;
    };
    // Already on screen (or no observer support): show straight away.
    if (typeof IntersectionObserver === "undefined" || inView()) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <Tag {...props} ref={setRef} className={`pf-reveal${shown ? " pf-in" : ""} ${className}`}>
      {children}
    </Tag>
  );
}
