import { motion } from "motion/react";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-[90svh] flex flex-col justify-between px-6 md:px-10 pt-24 pb-10 overflow-hidden"
    >
      <div className="absolute inset-0 mesh-bg opacity-60 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 [background:radial-gradient(60%_60%_at_50%_100%,color-mix(in_oklab,var(--color-accent)_18%,transparent),transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl w-full mx-auto flex items-end justify-between">
        <div className="font-mono text-[10px] tracking-[0.45em] uppercase text-muted-foreground">
          005 — Contact
        </div>
        <div className="font-mono text-[10px] tracking-[0.45em] uppercase text-muted-foreground hidden sm:block">
          End of file
        </div>
      </div>

      <div className="relative max-w-7xl w-full mx-auto my-auto py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-end"
        >
          <div>
            <div className="font-mono text-[10px] tracking-[0.45em] uppercase text-muted-foreground mb-6">
              Let's make something — together
            </div>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight">
              Start a <span className="italic text-foreground/70">project</span>.
            </h2>
            <p className="mt-6 max-w-lg text-muted-foreground leading-relaxed">
              Booking a limited number of premium web, motion and content
              partnerships for Q3 / Q4 — selected brands and founders only.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="mailto:puiyomiedits@gmail.com"
                data-cursor-label="Email"
                className="group inline-flex items-center gap-3 rounded-full bg-foreground text-background px-6 py-3.5 font-mono text-[11px] tracking-[0.3em] uppercase hover:bg-foreground/90 transition-colors"
              >
                puiyomiedits@gmail.com
                <span className="transition-transform group-hover:translate-x-1">↗</span>
              </a>
              <a
                href="https://www.instagram.com/puiyomi/"
                target="_blank"
                rel="noreferrer"
                data-cursor-label="DM"
                className="group inline-flex items-center gap-3 rounded-full glass px-6 py-3.5 font-mono text-[11px] tracking-[0.3em] uppercase text-foreground/85 hover:text-foreground transition-colors"
              >
                DM on Instagram
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { l: "Instagram", h: "https://www.instagram.com/puiyomi/", v: "@puiyomi" },
              { l: "YouTube", h: "https://www.youtube.com/@puiedits", v: "@puiedits" },
              { l: "Email", h: "mailto:puiyomiedits@gmail.com", v: "puiyomiedits" },
              { l: "Bros Fahrschule", h: "https://brosfahrschule.vercel.app", v: "Live site" },
            ].map((s) => (
              <a
                key={s.l}
                href={s.h}
                target="_blank"
                rel="noreferrer"
                data-cursor-label="Open"
                className="glass hover-lift rounded-xl p-5 flex flex-col gap-3 font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <span>{s.l}</span>
                  <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                </div>
                <span className="font-display text-lg normal-case tracking-tight text-foreground">{s.v}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <footer className="relative max-w-7xl w-full mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-4 font-mono text-[10px] tracking-[0.35em] uppercase text-muted-foreground">
        <div>© MMXXVI — puiyomi</div>
        <div className="hidden md:block">Crafted with restraint</div>
        <div>Remote · Worldwide</div>
      </footer>
    </section>
  );
}