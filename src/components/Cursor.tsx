import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 28, stiffness: 320, mass: 0.4 });
  const sy = useSpring(y, { damping: 28, stiffness: 320, mass: 0.4 });
  const [variant, setVariant] = useState<"default" | "hover" | "media">("default");
  const [label, setLabel] = useState<string>("");
  const [enabled, setEnabled] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mql = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mql.matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const media = t.closest("video, [data-cursor='media']") as HTMLElement | null;
      const interactive = t.closest(
        "a, button, [role='button'], [data-cursor='hover']"
      ) as HTMLElement | null;
      if (media) {
        setVariant("media");
        setLabel(media.getAttribute("data-cursor-label") || "Play");
      } else if (interactive) {
        setVariant("hover");
        setLabel(interactive.getAttribute("data-cursor-label") || "");
      } else {
        setVariant("default");
        setLabel("");
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = variant === "media" ? 64 : variant === "hover" ? 36 : 12;

  return (
    <>
      {/* dot */}
      <motion.div
        className="fixed left-0 top-0 z-[80] pointer-events-none mix-blend-difference"
        style={{ x, y }}
      >
        <div
          className="rounded-full bg-foreground"
          style={{
            width: 6,
            height: 6,
            transform: "translate(-50%,-50%)",
            opacity: variant === "default" ? 1 : 0,
            transition: "opacity 200ms ease",
          }}
        />
      </motion.div>
      {/* ring */}
      <motion.div
        ref={ref}
        className="fixed left-0 top-0 z-[80] pointer-events-none"
        style={{ x: sx, y: sy }}
      >
        <motion.div
          animate={{ width: size, height: size }}
          transition={{ type: "spring", damping: 26, stiffness: 320 }}
          className="rounded-full border border-foreground/40 flex items-center justify-center"
          style={{
            transform: "translate(-50%,-50%)",
            background:
              variant === "media"
                ? "color-mix(in oklab, var(--color-foreground) 6%, transparent)"
                : variant === "hover"
                  ? "color-mix(in oklab, var(--color-foreground) 4%, transparent)"
                  : "transparent",
          }}
        >
          {label && (
            <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-foreground select-none">
              {label}
            </span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
}