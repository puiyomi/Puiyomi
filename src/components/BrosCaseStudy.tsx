import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SmartVideo } from "./SmartVideo";

export function BrosCaseStudy() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [120, -120]);

  return (
    <section id="bros" ref={ref} className="relative py-28 md:py-40 px-6 md:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* section header */}
        <div className="flex items-end justify-between mb-12 md:mb-20">
          <div>
            <div className="font-mono text-[10px] tracking-[0.45em] uppercase text-muted-foreground mb-3">
              003 — Featured Case Study
            </div>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">
              Bros<span className="text-accent">.</span> Fahrschule<span className="italic text-foreground/60">.</span>
            </h2>
          </div>
          <a
            href="https://bros-fahrschule.de"
            target="_blank"
            rel="noreferrer"
            data-cursor-label="Visit"
            className="hidden md:inline-flex items-center gap-3 rounded-full glass px-5 py-2.5 font-mono text-[10px] tracking-[0.35em] uppercase text-foreground/85 hover:text-foreground transition-colors"
          >
            Live site ↗
          </a>
        </div>

        {/* main hero card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative grid grid-cols-12 gap-4 md:gap-6 items-stretch"
        >
          {/* desktop browser */}
          <motion.div
            style={{ y: y1 }}
            className="col-span-12 md:col-span-8 relative rounded-2xl overflow-hidden card-glow"
          >
            <div className="flex items-center gap-1.5 px-4 py-2.5 glass-strong border-b border-border">
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
              <span className="ml-4 font-mono text-[10px] text-muted-foreground tracking-wider">
                bros-fahrschule.de
              </span>
            </div>
            <div className="relative aspect-[16/10] bg-secondary overflow-hidden">
              <SmartVideo
                src="/work/Featured/bros_fahrschule.mp4"
                className="h-full w-full object-cover"
                interactiveAudio
              />
              <div className="absolute inset-0 [background:linear-gradient(180deg,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
                <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-foreground/80 mb-2">
                  Drive Different
                </div>
                <div className="font-display text-3xl md:text-5xl leading-none">
                  Bros<span className="text-accent">.</span> Fahrschule
                </div>
              </div>
            </div>
          </motion.div>

          {/* phone */}
          <motion.div
            style={{ y: y2 }}
            className="col-span-6 md:col-span-4 relative rounded-[2rem] overflow-hidden border-[6px] border-foreground/95 card-glow bg-background aspect-[9/16] md:aspect-auto md:h-auto"
          >
            <SmartVideo
              src="/work/Advertising/-6nNjrjihsq_576.mp4"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 pointer-events-none [background:linear-gradient(180deg,rgba(0,0,0,0.3),transparent_30%,transparent_75%,rgba(0,0,0,0.5))]" />
          </motion.div>
        </motion.div>

        {/* content + meta row */}
        <div className="mt-12 md:mt-20 grid grid-cols-12 gap-6 md:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-12 md:col-span-7"
          >
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-4">
              Brand · Web · Motion · Social
            </div>
            <p className="font-display text-2xl md:text-4xl leading-[1.2] text-balance">
              A full rebrand for a German driving school — built around{" "}
              <span className="italic text-foreground/70">social-first storytelling</span>,
              cinematic web and a mobile experience that finally feels like the
              people behind it.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-12 md:col-span-5 grid grid-cols-2 gap-4"
          >
            {[
              { l: "Scope", v: "Identity · Web · Reels" },
              { l: "Year", v: "2025" },
              { l: "Engagement", v: "+312%" },
              { l: "Build", v: "Next.js + Motion" },
            ].map((m) => (
              <div key={m.l} className="glass rounded-xl p-4">
                <div className="font-mono text-[9px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
                  {m.l}
                </div>
                <div className="font-display text-lg text-foreground">{m.v}</div>
              </div>
            ))}
            <a
              href="https://bros-fahrschule.de"
              target="_blank"
              rel="noreferrer"
              data-cursor-label="Visit"
              className="col-span-2 group inline-flex items-center justify-between gap-3 rounded-xl bg-foreground text-background px-5 py-4 font-mono text-[11px] tracking-[0.3em] uppercase hover:bg-foreground/90 transition-colors"
            >
              Visit live site
              <span className="transition-transform group-hover:translate-x-1">↗</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}