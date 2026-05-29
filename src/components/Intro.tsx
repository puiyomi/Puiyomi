import { motion, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useState } from "react";

const KEY = "puiyomi_intro_played";
const letters = ["P", "U", "I", "Y", "O", "M", "I"];

export function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    const total = reduce ? 900 : 3600;
    const t1 = setTimeout(() => setPhase(1), reduce ? 200 : 1300);
    const t2 = setTimeout(() => setPhase(2), reduce ? 500 : 2400);
    const t3 = setTimeout(() => setPhase(3), reduce ? 750 : 3000);
    const t4 = setTimeout(() => {
      sessionStorage.setItem(KEY, "1");
      onDone();
    }, total);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onDone, reduce]);

  const letterV: Variants = {
    hidden: { y: "120%", opacity: 0, filter: "blur(20px)" },
    show: (i: number) => ({
      y: "0%",
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: 1.3,
        ease: [0.16, 1, 0.3, 1] as const,
        delay: 0.07 * i,
      },
    }),
  };

  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 3 ? 0 : 1 }}
      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background overflow-hidden"
      style={{ pointerEvents: phase === 3 ? "none" : "auto" }}
    >
      {/* cinematic light wash */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8 }}
        className="absolute inset-0 mesh-bg"
      />
      <div className="absolute inset-0 [background:radial-gradient(70%_55%_at_50%_50%,transparent_40%,rgba(0,0,0,0.85)_100%)]" />

      {/* sweeping silver light */}
      <motion.div
        initial={{ x: "-120%", opacity: 0 }}
        animate={{ x: phase >= 1 ? "120%" : "-120%", opacity: phase >= 1 ? 0.5 : 0 }}
        transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
        className="absolute inset-y-0 w-[40%] -skew-x-12 bg-gradient-to-r from-transparent via-foreground/15 to-transparent blur-2xl"
      />

      {/* top meta */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: phase >= 1 && phase < 3 ? 1 : 0 }}
        transition={{ duration: 0.8 }}
        className="absolute top-8 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.55em] text-muted-foreground uppercase"
      >
        Web · Motion · Content
      </motion.div>

      {/* PUIYOMI wordmark */}
      <motion.div
        animate={{
          scale: phase >= 2 ? 0.94 : 1,
          y: phase >= 2 ? -6 : 0,
          letterSpacing: phase >= 2 ? "-0.02em" : "-0.04em",
        }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex items-baseline"
      >
        {letters.map((l, i) => (
          <span key={i} className="overflow-hidden inline-flex">
            <motion.span
              custom={i}
              variants={letterV}
              initial="hidden"
              animate="show"
              className="silver-sheen font-display text-[16vw] md:text-[12vw] leading-[0.85] tracking-[-0.04em] inline-block"
              style={{ fontWeight: 300 }}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </motion.div>

      {/* bottom caption */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{
          opacity: phase >= 2 && phase < 3 ? 1 : 0,
          y: phase >= 2 ? 0 : 10,
        }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center"
      >
        <div className="font-mono text-[10px] tracking-[0.55em] text-muted-foreground uppercase">
          Creative Studio — MMXXVI
        </div>
      </motion.div>

      {/* curtain wipe */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: phase === 3 ? "-100%" : "100%" }}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 bg-background"
      />
    </motion.div>
  );
}

export function hasIntroPlayed() {
  if (typeof window === "undefined") return true;
  return sessionStorage.getItem(KEY) === "1";
}