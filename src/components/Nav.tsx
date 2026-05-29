import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { getSoundEnabled, setSound } from "./SoundFx";

export function Nav() {
  const [sound, setSoundState] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setSoundState(getSoundEnabled());
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = () => {
    const next = !sound;
    setSoundState(next);
    setSound(next);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-5 flex items-center justify-between transition-colors duration-500 ${
        scrolled ? "backdrop-blur-xl bg-background/55 border-b border-border" : ""
      }`}
    >
      <a href="/#top" className="flex items-center gap-3 group" data-cursor-label="Top">
        <span className="silver-sheen font-display text-xl tracking-tight">puiyomi</span>
        <span className="hidden sm:inline h-1 w-1 rounded-full bg-accent/80" />
        <span className="font-mono text-[10px] tracking-[0.35em] uppercase text-muted-foreground hidden sm:inline">
          Creative Studio
        </span>
      </a>
      <nav className="font-mono text-[11px] tracking-[0.3em] uppercase text-muted-foreground flex items-center gap-5 md:gap-7">
        <a href="/#work" className="hover:text-foreground transition-colors">Work</a>
        <a href="/projects" className="hover:text-foreground transition-colors">Archive</a>
        <a href="/#bros" className="hidden sm:inline hover:text-foreground transition-colors">Case</a>
        <a href="/#about" className="hidden sm:inline hover:text-foreground transition-colors">Services</a>
        <a
          href="/#contact"
          data-cursor-label="Hire"
          className="rounded-full bg-foreground text-background px-4 py-2 hover:bg-foreground/90 transition-colors"
        >
          Hire me
        </a>
        <button
          onClick={toggle}
          aria-label="Toggle sound"
          data-cursor-label={sound ? "Mute" : "Sound"}
          className="hidden md:inline-flex items-center gap-2 hover:text-foreground transition-colors"
        >
          <span className="relative inline-flex h-1.5 w-1.5">
            <span
              className={`absolute inset-0 rounded-full ${sound ? "bg-foreground animate-ping" : "bg-muted-foreground/40"}`}
            />
            <span
              className={`absolute inset-0 rounded-full ${sound ? "bg-foreground" : "bg-muted-foreground/60"}`}
            />
          </span>
          {sound ? "Sound on" : "Sound off"}
        </button>
      </nav>
    </motion.header>
  );
}