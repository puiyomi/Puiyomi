import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef } from "react";
import { SmartVideo } from "./SmartVideo";

const LEFT_CLIPS = [
  "/work/Motion/KM-Yqx_sKKa_576.mp4",
  "/work/Advertising/U7UhLiekarK_576.mp4",
  "/work/Motion/LoPDzGy7s8T_576.mp4",
];

const RIGHT_CLIPS = [
  "/work/Advertising/-6nNjrjihsq_576.mp4",
  "/work/Motion/JUmH89GeasA_576.mp4",
  "/work/Anime/NPo5yBiWhnG_576.mp4",
];

function Column({
  clips,
  reverse,
  ratio,
}: {
  clips: string[];
  reverse?: boolean;
  ratio: "9/16" | "16/9" | "4/5";
}) {
  const loop = [...clips, ...clips];
  return (
    <div className="relative h-full overflow-hidden">
      <div
        className={`flex flex-col gap-4 ${reverse ? "scroll-marquee-reverse" : "scroll-marquee"}`}
      >
        {loop.map((src, i) => (
          <div
            key={i}
            className="relative w-full overflow-hidden rounded-xl card-glow bg-secondary"
            style={{ aspectRatio: ratio.replace("/", " / ") }}
            data-cursor="media"
            data-cursor-label="View"
          >
            <SmartVideo
              src={src}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 pointer-events-none [background:linear-gradient(180deg,transparent_60%,rgba(0,0,0,0.45)_100%)]" />
          </div>
        ))}
      </div>
      {/* fade masks */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  const reveal: Variants = {
    hidden: { y: "115%", opacity: 0 },
    show: (i: number) => ({
      y: "0%",
      opacity: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 + i * 0.1 },
    }),
  };

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden pt-28 md:pt-24"
    >
      {/* ambient depth */}
      <div className="absolute inset-0 mesh-bg opacity-80" />
      <div className="absolute inset-0 [background:radial-gradient(80%_60%_at_50%_120%,transparent_0%,var(--color-background)_70%)]" />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 px-6 md:px-10 pb-10"
      >
        {/* LEFT — wordmark + intro */}
        <div className="flex flex-col justify-between min-h-[88svh] lg:min-h-[100svh] lg:pr-6">
          {/* meta */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="flex items-center gap-3 font-mono text-[10px] tracking-[0.45em] uppercase text-muted-foreground"
          >
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-emerald-400/80 animate-ping" />
              <span className="absolute inset-0 rounded-full bg-emerald-400" />
            </span>
            Available · Q3 MMXXVI
          </motion.div>

          {/* wordmark */}
          <div className="my-10 lg:my-0">
            <div className="overflow-hidden mb-2">
              <motion.h1
                variants={reveal}
                initial="hidden"
                animate="show"
                custom={0}
                className="silver-sheen font-display text-[19vw] lg:text-[11.5vw] leading-[0.85] tracking-[-0.045em]"
                style={{ fontWeight: 300 }}
              >
                PUIYOMI
              </motion.h1>
            </div>
            <div className="overflow-hidden">
              <motion.p
                variants={reveal}
                initial="hidden"
                animate="show"
                custom={1}
                className="font-display text-2xl md:text-3xl lg:text-4xl text-foreground/85"
              >
                Web<span className="text-muted-foreground">.</span>{" "}
                Motion<span className="text-muted-foreground">.</span>{" "}
                Content<span className="text-accent">.</span>
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-8 max-w-md text-base md:text-[17px] leading-[1.55] text-muted-foreground"
            >
              An independent creative studio crafting{" "}
              <span className="text-foreground">premium websites</span>, viral{" "}
              <span className="text-foreground">reels</span> and modern{" "}
              <span className="text-foreground">digital brands</span> — built for
              the way attention works today.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.05 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                data-cursor-label="View"
                className="group inline-flex items-center gap-3 rounded-full bg-foreground text-background px-6 py-3.5 font-mono text-[11px] tracking-[0.3em] uppercase hover:bg-foreground/90 transition-colors"
              >
                See selected work
                <span className="transition-transform group-hover:translate-x-1">↗</span>
              </a>
              <a
                href="#contact"
                data-cursor-label="Email"
                className="group inline-flex items-center gap-3 rounded-full glass px-6 py-3.5 font-mono text-[11px] tracking-[0.3em] uppercase text-foreground/85 hover:text-foreground transition-colors"
              >
                Start a project
              </a>
            </motion.div>
          </div>

          {/* footer row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="hidden lg:grid grid-cols-3 gap-6 font-mono text-[10px] tracking-[0.35em] uppercase text-muted-foreground"
          >
            <div>
              <div className="text-foreground font-display text-2xl normal-case tracking-tight">40+</div>
              brands directed
            </div>
            <div>
              <div className="text-foreground font-display text-2xl normal-case tracking-tight">1B+</div>
              organic views
            </div>
            <div>
              <div className="text-foreground font-display text-2xl normal-case tracking-tight">06</div>
              years shipping
            </div>
          </motion.div>
        </div>

        {/* RIGHT — live showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[80svh] lg:h-[100svh] grid grid-cols-2 gap-4"
        >
          {/* subtle glow behind columns */}
          <div className="pointer-events-none absolute -inset-10 ember-glow opacity-30 blur-3xl" />
          <Column clips={LEFT_CLIPS} ratio="9/16" />
          <Column clips={RIGHT_CLIPS} ratio="9/16" reverse />

          {/* glass status chip */}
          <div className="absolute top-4 left-4 glass rounded-full px-3.5 py-1.5 font-mono text-[9px] tracking-[0.4em] uppercase text-foreground/80 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Live reel
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}