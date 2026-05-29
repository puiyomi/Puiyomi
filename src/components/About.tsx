import { motion } from "motion/react";

const SERVICES = [
  {
    n: "01",
    title: "Web Design & Build",
    body: "Premium, custom-built websites with cinematic motion, polished UI and obsessive attention to detail.",
    tags: ["Web", "Motion", "UI"],
  },
  {
    n: "02",
    title: "Reels & Social Edits",
    body: "Short-form video that earns the scroll — built around modern internet pacing, sound design and tension.",
    tags: ["Reels", "TikTok", "Shorts"],
  },
  {
    n: "03",
    title: "Motion, VFX & SFX",
    body: "After Effects motion, VFX and sound design — type, logos and brand films built to feel cinematic.",
    tags: ["After Effects", "VFX", "SFX"],
  },
  {
    n: "04",
    title: "Creative Direction",
    body: "End-to-end direction across web, content and brand — one continuous craft, one consistent voice.",
    tags: ["Strategy", "Art Direction"],
  },
];

export function About() {
  return (
    <section id="about" className="relative py-28 md:py-40 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Personal note */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-20 mb-24 md:mb-32 items-start">
          <div>
            <div className="font-mono text-[10px] tracking-[0.45em] uppercase text-muted-foreground mb-3">
              003 — About
            </div>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight leading-[1]">
              Hi, I'm <span className="italic text-foreground/80">Puiyomi</span>.
            </h2>
            <div className="mt-6 font-mono text-[10px] tracking-[0.4em] uppercase text-muted-foreground">
              25 · Independent · Remote
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 text-lg md:text-xl leading-[1.55] text-foreground/85 max-w-xl"
          >
            <p>
              I started editing at <span className="text-foreground">15</span> and have
              been quietly obsessed with motion, story and visual craft ever
              since — that's over <span className="text-foreground">10 years</span> of
              shaping how things move on a screen.
            </p>
            <p className="text-muted-foreground">
              I spent a year as a content manager, learned what makes brands
              actually grow, and then went independent to build my own creative
              practice — websites, reels, motion and direction, all under one roof.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "After Effects",
                "Premiere Pro",
                "Motion Design",
                "VFX",
                "SFX",
                "Web Design",
                "Content",
                "Direction",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border px-3 py-1.5 font-mono text-[9px] tracking-[0.3em] uppercase text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="flex items-end justify-between mb-12 md:mb-16">
          <div>
            <div className="font-mono text-[10px] tracking-[0.45em] uppercase text-muted-foreground mb-3">
              004 — Services
            </div>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">
              What I <span className="italic text-foreground/70">do</span>.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.9, delay: (i % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass hover-lift rounded-2xl p-7 md:p-9 group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-muted-foreground">
                  — {s.n}
                </div>
                <div className="h-2 w-2 rounded-full bg-accent/80 group-hover:scale-150 transition-transform" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl tracking-tight mb-3">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6 max-w-md">{s.body}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border px-3 py-1 font-mono text-[9px] tracking-[0.3em] uppercase text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* metrics row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5"
        >
          {[
            { v: "40+", l: "Brands directed" },
            { v: "1B+", l: "Organic views" },
            { v: "06", l: "Years shipping" },
            { v: "100%", l: "Hands-on craft" },
          ].map((m) => (
            <div key={m.l} className="glass rounded-xl p-5 text-center">
              <div className="silver-sheen font-display text-3xl md:text-4xl">{m.v}</div>
              <div className="font-mono text-[10px] tracking-[0.35em] uppercase text-muted-foreground mt-2">
                {m.l}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}