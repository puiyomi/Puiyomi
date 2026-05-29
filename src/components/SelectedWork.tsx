import { motion } from "motion/react";
import { useState } from "react";
import { SmartVideo } from "./SmartVideo";

type Piece = {
  n: string;
  title: string;
  client: string;
  tags: string[];
  year: string;
  src: string;
  ratio: "16/9" | "9/16" | "4/5";
  span: "lg" | "md" | "sm";
};

const pieces: Piece[] = [
  {
    n: "01",
    title: "After the Signal",
    client: "Brand Spot",
    tags: ["Advertising", "Direction"],
    year: "2025",
    src: "/work/Advertising/U7UhLiekarK_576.mp4",
    ratio: "16/9",
    span: "lg",
  },
  {
    n: "02",
    title: "Vertical Bloom",
    client: "Social Series",
    tags: ["Reels", "Edit"],
    year: "2025",
    src: "/work/Advertising/-6nNjrjihsq_576.mp4",
    ratio: "9/16",
    span: "sm",
  },
  {
    n: "03",
    title: "Kinetic Frame",
    client: "Motion Identity",
    tags: ["Motion", "Branding"],
    year: "2024",
    src: "/work/Motion/KM-Yqx_sKKa_576.mp4",
    ratio: "16/9",
    span: "md",
  },
  {
    n: "04",
    title: "Soft Static",
    client: "Ambient Loop",
    tags: ["Motion", "Loop"],
    year: "2024",
    src: "/work/Motion/LoPDzGy7s8T_576.mp4",
    ratio: "16/9",
    span: "md",
  },
  {
    n: "05",
    title: "Long Take",
    client: "YouTube Story",
    tags: ["Edit", "Story"],
    year: "2025",
    src: "/work/YouTube/MZEkA4DNaRW_576.mp4",
    ratio: "16/9",
    span: "lg",
  },
  {
    n: "06",
    title: "Tone Study",
    client: "Pocket Film",
    tags: ["Motion", "Color"],
    year: "2024",
    src: "/work/Motion/JUmH89GeasA_576.mp4",
    ratio: "9/16",
    span: "sm",
  },
  {
    n: "07",
    title: "Neon Cut",
    client: "Anime Edit",
    tags: ["Edit", "Anime"],
    year: "2024",
    src: "/work/Anime/NPo5yBiWhnG_576.mp4",
    ratio: "9/16",
    span: "sm",
  },
  {
    n: "08",
    title: "Arc Light",
    client: "Anime Series",
    tags: ["Edit", "Color"],
    year: "2024",
    src: "/work/Anime/Bd4eqWPDkmg_576.mp4",
    ratio: "9/16",
    span: "sm",
  },
  {
    n: "09",
    title: "Headshot",
    client: "Gameplay Edit",
    tags: ["Edit", "Gaming"],
    year: "2024",
    src: "/work/Valorant/Mz9KrWb-sdG_576.mp4",
    ratio: "9/16",
    span: "sm",
  },
  {
    n: "10",
    title: "Cold Open",
    client: "Motion Loop",
    tags: ["Motion"],
    year: "2024",
    src: "/work/Motion/6iDkbi8Vw8u_576.mp4",
    ratio: "16/9",
    span: "md",
  },
  {
    n: "11",
    title: "After Glow",
    client: "Motion Identity",
    tags: ["Motion", "Branding"],
    year: "2024",
    src: "/work/Motion/32ShWnKFmwh_576.mp4",
    ratio: "16/9",
    span: "md",
  },
];

function ProjectCard({ p, i }: { p: Piece; i: number }) {
  const [hover, setHover] = useState(false);

  const colSpan =
    p.span === "lg"
      ? "md:col-span-8"
      : p.span === "md"
        ? "md:col-span-6"
        : "md:col-span-4";

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.08 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`col-span-12 ${colSpan} group`}
    >
      <div
        className="relative w-full overflow-hidden rounded-2xl card-glow hover-lift bg-secondary"
        style={{ aspectRatio: p.ratio.replace("/", " / ") }}
        data-cursor="media"
        data-cursor-label="Play"
      >
        <motion.div
          animate={{ scale: hover ? 1.05 : 1.01 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <SmartVideo
            src={p.src}
            className="h-full w-full object-cover"
            interactiveAudio
          />
        </motion.div>
        {/* gradient + grain wash */}
        <div className="absolute inset-0 pointer-events-none [background:linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.7)_100%)]" />

        {/* top chips */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span
                key={t}
                className="glass rounded-full px-3 py-1 font-mono text-[9px] tracking-[0.3em] uppercase text-foreground/85"
              >
                {t}
              </span>
            ))}
          </div>
          <span className="glass rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.3em] uppercase text-foreground/80">
            {p.year}
          </span>
        </div>

        {/* bottom title */}
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[9px] tracking-[0.4em] uppercase text-foreground/65 mb-1.5">
              — {p.n} · {p.client}
            </div>
            <h3 className="font-display text-2xl md:text-3xl leading-[1] tracking-tight text-foreground">
              {p.title}
            </h3>
          </div>
          <motion.div
            animate={{ y: hover ? -4 : 0, opacity: hover ? 1 : 0.7 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0 glass-strong rounded-full h-11 w-11 flex items-center justify-center text-foreground"
          >
            ↗
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

export function SelectedWork() {
  return (
    <section id="work" className="relative pt-28 md:pt-40 pb-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10 md:mb-16">
          <div>
            <div className="font-mono text-[10px] tracking-[0.45em] uppercase text-muted-foreground mb-3">
              002 — Selected Work
            </div>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">
              Work that <span className="italic text-foreground/70">moves</span>.
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-3 font-mono text-[10px] tracking-[0.35em] uppercase text-muted-foreground">
            <span className="h-px w-12 bg-border" />
            MMXXIV — MMXXVI
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-5">
          {pieces.map((p, i) => (
            <ProjectCard key={p.n} p={p} i={i} />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <a
            href="#contact"
            data-cursor-label="Brief"
            className="group inline-flex items-center gap-3 rounded-full glass px-6 py-3.5 font-mono text-[11px] tracking-[0.3em] uppercase text-foreground/85 hover:text-foreground transition-colors"
          >
            Have a project in mind?
            <span className="transition-transform group-hover:translate-x-1">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}