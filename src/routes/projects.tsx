import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Nav } from "@/components/Nav";
import { Cursor } from "@/components/Cursor";
import { SoundFx } from "@/components/SoundFx";
import { SmartVideo, setActiveAudio } from "@/components/SmartVideo";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Archive — puiyomi" },
      {
        name: "description",
        content:
          "The full creative archive of puiyomi — websites, motion, reels, anime edits, gaming and brand work.",
      },
      { property: "og:title", content: "Archive — puiyomi" },
      {
        property: "og:description",
        content:
          "Websites, motion, reels, anime, gaming and brand work — the full creative archive.",
      },
    ],
  }),
  component: ProjectsPage,
});

type Cat =
  | "All"
  | "Web Design"
  | "Reels"
  | "Motion"
  | "Advertising"
  | "Anime"
  | "Valorant"
  | "YouTube";

type Item = {
  id: string;
  title: string;
  client: string;
  category: Exclude<Cat, "All">;
  year: string;
  src: string;
  ratio: "16/9" | "9/16" | "4/5";
};

const items: Item[] = [
  // Web Design
  {
    id: "web-bros",
    title: "Bros. Fahrschule",
    client: "Brand · Web · Motion",
    category: "Web Design",
    year: "2025",
    src: "/work/Featured/bros_fahrschule.mp4",
    ratio: "16/9",
  },

  // Advertising
  {
    id: "ad-01",
    title: "After the Signal",
    client: "Brand Spot",
    category: "Advertising",
    year: "2025",
    src: "/work/Advertising/U7UhLiekarK_576.mp4",
    ratio: "16/9",
  },
  {
    id: "ad-02",
    title: "Vertical Bloom",
    client: "Campaign",
    category: "Advertising",
    year: "2025",
    src: "/work/Advertising/-6nNjrjihsq_576.mp4",
    ratio: "9/16",
  },

  // Reels / Social Media (vertical-first edits)
  {
    id: "reel-01",
    title: "Pocket Film",
    client: "Social Series",
    category: "Reels",
    year: "2024",
    src: "/work/Motion/JUmH89GeasA_576.mp4",
    ratio: "9/16",
  },
  {
    id: "reel-02",
    title: "Soft Static",
    client: "Reel Loop",
    category: "Reels",
    year: "2024",
    src: "/work/Motion/LoPDzGy7s8T_576.mp4",
    ratio: "16/9",
  },

  // Motion
  {
    id: "mo-01",
    title: "Kinetic Frame",
    client: "Motion Identity",
    category: "Motion",
    year: "2024",
    src: "/work/Motion/KM-Yqx_sKKa_576.mp4",
    ratio: "16/9",
  },
  {
    id: "mo-02",
    title: "Cold Open",
    client: "Motion Loop",
    category: "Motion",
    year: "2024",
    src: "/work/Motion/6iDkbi8Vw8u_576.mp4",
    ratio: "16/9",
  },
  {
    id: "mo-03",
    title: "After Glow",
    client: "Motion Identity",
    category: "Motion",
    year: "2024",
    src: "/work/Motion/32ShWnKFmwh_576.mp4",
    ratio: "16/9",
  },

  // Anime
  {
    id: "an-01",
    title: "Neon Cut",
    client: "Anime Edit",
    category: "Anime",
    year: "2024",
    src: "/work/Anime/NPo5yBiWhnG_576.mp4",
    ratio: "9/16",
  },
  {
    id: "an-02",
    title: "Arc Light",
    client: "Anime Series",
    category: "Anime",
    year: "2024",
    src: "/work/Anime/Bd4eqWPDkmg_576.mp4",
    ratio: "9/16",
  },
  {
    id: "an-03",
    title: "Sakura Flow",
    client: "Anime Edit",
    category: "Anime",
    year: "2024",
    src: "/work/Anime/5LRW-UyrJq8_576.mp4",
    ratio: "9/16",
  },
  {
    id: "an-04",
    title: "Phantom Frame",
    client: "Anime Edit",
    category: "Anime",
    year: "2024",
    src: "/work/Anime/NGCXZVnK-4c_576.mp4",
    ratio: "9/16",
  },
  {
    id: "an-05",
    title: "Last Stand",
    client: "Anime Edit",
    category: "Anime",
    year: "2024",
    src: "/work/Anime/SHVDC_qMQVY_576.mp4",
    ratio: "9/16",
  },

  // Valorant
  {
    id: "va-01",
    title: "Headshot",
    client: "Gameplay Edit",
    category: "Valorant",
    year: "2024",
    src: "/work/Valorant/Mz9KrWb-sdG_576.mp4",
    ratio: "9/16",
  },
  {
    id: "va-02",
    title: "Ace Reel",
    client: "Gameplay Edit",
    category: "Valorant",
    year: "2024",
    src: "/work/Valorant/2HDNMuZE3sL_576.mp4",
    ratio: "9/16",
  },
  {
    id: "va-03",
    title: "Clutch",
    client: "Gameplay Edit",
    category: "Valorant",
    year: "2024",
    src: "/work/Valorant/6GGRX7GSWJV_576.mp4",
    ratio: "9/16",
  },
  {
    id: "va-04",
    title: "Flick",
    client: "Gameplay Edit",
    category: "Valorant",
    year: "2024",
    src: "/work/Valorant/78mDgJwLNXP_576.mp4",
    ratio: "9/16",
  },
  {
    id: "va-05",
    title: "Echo",
    client: "Gameplay Edit",
    category: "Valorant",
    year: "2024",
    src: "/work/Valorant/Ht8wmbmY34i_576.mp4",
    ratio: "9/16",
  },
  {
    id: "va-06",
    title: "Tempo",
    client: "Gameplay Edit",
    category: "Valorant",
    year: "2024",
    src: "/work/Valorant/TSUMsE9Y7JB_576.mp4",
    ratio: "9/16",
  },
  {
    id: "va-07",
    title: "Last Round",
    client: "Gameplay Edit",
    category: "Valorant",
    year: "2024",
    src: "/work/Valorant/UDfC3-H7V_R_576.mp4",
    ratio: "9/16",
  },

  // YouTube
  {
    id: "yt-01",
    title: "Long Take",
    client: "YouTube Story",
    category: "YouTube",
    year: "2025",
    src: "/work/YouTube/MZEkA4DNaRW_576.mp4",
    ratio: "16/9",
  },
];

const CATEGORIES: Cat[] = [
  "All",
  "Web Design",
  "Reels",
  "Motion",
  "Advertising",
  "Anime",
  "Valorant",
  "YouTube",
];

function ProjectsPage() {
  const [filter, setFilter] = useState<Cat>("All");
  const [focused, setFocused] = useState<{
    item: Item;
    rect: { top: number; left: number; width: number; height: number };
  } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const closeFocus = useCallback(() => {
    setActiveAudio(null);
    setFocused(null);
  }, []);

  // Close on any scroll / wheel / touchmove / keydown(esc)
  useEffect(() => {
    if (!focused) return;
    let armed = false;
    const arm = setTimeout(() => {
      armed = true;
    }, 350);
    const onScroll = () => {
      if (armed) closeFocus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeFocus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!armed) return;
      const t = e.target as HTMLElement | null;
      if (!t) return;
      // Clicks inside the focused card are ignored; clicks on another
      // archive card will switch focus via its own handler.
      if (t.closest("[data-focus-card]")) return;
      if (t.closest("[data-archive-card]")) return;
      closeFocus();
    };
    window.addEventListener("wheel", onScroll, { passive: true });
    window.addEventListener("touchmove", onScroll, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      clearTimeout(arm);
      window.removeEventListener("wheel", onScroll);
      window.removeEventListener("touchmove", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [focused, closeFocus]);

  const filtered = useMemo(
    () => (filter === "All" ? items : items.filter((i) => i.category === filter)),
    [filter],
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: items.length };
    for (const i of items) map[i.category] = (map[i.category] ?? 0) + 1;
    return map;
  }, []);

  return (
    <div className="relative bg-background text-foreground grain min-h-screen">
      <SoundFx />
      <Cursor />
      <Nav />

      <main className="pt-32 md:pt-40 pb-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          {/* header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-end justify-between gap-6 mb-10 md:mb-14"
          >
            <div>
              <div className="font-mono text-[10px] tracking-[0.45em] uppercase text-muted-foreground mb-3">
                — Archive · MMXX—MMXXVI
              </div>
              <h1 className="font-display text-5xl md:text-7xl tracking-tight leading-[0.95]">
                The full <span className="italic text-foreground/70">archive</span>.
              </h1>
              <p className="mt-5 max-w-xl text-foreground/65 text-sm md:text-base leading-relaxed">
                Every project, every category — websites, motion, reels, anime
                edits, gaming and brand work. Built quietly over the years.
              </p>
            </div>
            <Link
              to="/"
              data-cursor-label="Back"
              className="hidden md:inline-flex items-center gap-3 rounded-full glass px-5 py-2.5 font-mono text-[10px] tracking-[0.35em] uppercase text-foreground/85 hover:text-foreground transition-colors"
            >
              ← Home
            </Link>
          </motion.div>

          {/* filters */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="sticky top-[68px] z-30 -mx-6 md:-mx-10 px-6 md:px-10 py-3 mb-10 backdrop-blur-xl bg-background/55 border-y border-border"
          >
            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              {CATEGORIES.map((c) => {
                const active = filter === c;
                return (
                  <button
                    key={c}
                    onClick={() => setFilter(c)}
                    data-cursor-label={c}
                    className={`group relative rounded-full px-4 py-2 font-mono text-[10px] tracking-[0.3em] uppercase transition-all duration-500 ${
                      active
                        ? "bg-foreground text-background"
                        : "glass text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    {c}
                    <span
                      className={`ml-2 text-[9px] tabular-nums ${active ? "text-background/60" : "text-foreground/40"}`}
                    >
                      {counts[c] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* grid */}
          <motion.div layout className="grid grid-cols-12 gap-4 md:gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <ArchiveCard
                  key={item.id}
                  item={item}
                  index={i}
                  isFocusedActive={!!focused}
                  isThisFocused={focused?.item.id === item.id}
                  onOpen={(rect) => setFocused({ item, rect })}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* footer cta */}
          <div className="mt-20 md:mt-28 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-t border-border pt-10">
            <div>
              <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-3">
                — Open for collaboration
              </div>
              <h2 className="font-display text-3xl md:text-5xl tracking-tight leading-[1.05] max-w-xl">
                Building something{" "}
                <span className="italic text-foreground/70">memorable</span>?
              </h2>
            </div>
            <Link
              to="/"
              hash="contact"
              data-cursor-label="Brief"
              className="group inline-flex items-center justify-between gap-4 rounded-full bg-foreground text-background px-6 py-3.5 font-mono text-[11px] tracking-[0.3em] uppercase hover:bg-foreground/90 transition-colors"
            >
              Start a project
              <span className="transition-transform group-hover:translate-x-1">↗</span>
            </Link>
          </div>
        </div>
      </main>

      <FocusOverlay focused={focused} onClose={closeFocus} />
    </div>
  );
}

function ArchiveCard({
  item,
  index,
  isFocusedActive,
  isThisFocused,
  onOpen,
}: {
  item: Item;
  index: number;
  isFocusedActive: boolean;
  isThisFocused: boolean;
  onOpen: (rect: {
    top: number;
    left: number;
    width: number;
    height: number;
  }) => void;
}) {
  const [hover, setHover] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const colSpan =
    item.ratio === "16/9"
      ? "col-span-12 md:col-span-6"
      : item.ratio === "9/16"
        ? "col-span-6 md:col-span-3"
        : "col-span-6 md:col-span-4";

  const handleOpen = () => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    onOpen({ top: r.top, left: r.left, width: r.width, height: r.height });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
        delay: (index % 6) * 0.05,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`${colSpan} group`}
    >
      <div
        ref={cardRef}
        onClick={handleOpen}
        data-archive-card
        className="relative w-full overflow-hidden rounded-2xl card-glow hover-lift bg-secondary"
        style={{
          aspectRatio: item.ratio.replace("/", " / "),
          visibility: isThisFocused ? "hidden" : "visible",
          cursor: "pointer",
        }}
        data-cursor="media"
        data-cursor-label="Open"
      >
        <motion.div
          animate={{ scale: hover ? 1.06 : 1.01 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <SmartVideo
            src={item.src}
            className="h-full w-full object-cover"
            playing={isFocusedActive ? false : undefined}
          />
        </motion.div>
        <div className="absolute inset-0 pointer-events-none [background:linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.7)_100%)]" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="glass rounded-full px-3 py-1 font-mono text-[9px] tracking-[0.3em] uppercase text-foreground/85">
            {item.category}
          </span>
          <span className="glass rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.3em] uppercase text-foreground/80">
            {item.year}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="font-mono text-[9px] tracking-[0.4em] uppercase text-foreground/60 mb-1 truncate">
              {item.client}
            </div>
            <h3 className="font-display text-lg md:text-2xl leading-[1.05] tracking-tight text-foreground truncate">
              {item.title}
            </h3>
          </div>
          <motion.div
            animate={{ y: hover ? -3 : 0, opacity: hover ? 1 : 0.7 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0 glass-strong rounded-full h-9 w-9 flex items-center justify-center text-foreground"
          >
            ↗
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

function FocusOverlay({
  focused,
  onClose,
}: {
  focused: {
    item: Item;
    rect: { top: number; left: number; width: number; height: number };
  } | null;
  onClose: () => void;
}) {
  // Real intrinsic ratio is captured from the video element on loadedmetadata.
  const [realRatio, setRealRatio] = useState<number | null>(null);

  // Reset measured ratio whenever a new project is focused.
  useEffect(() => {
    setRealRatio(null);
  }, [focused?.item.id]);

  const target = useMemo(() => {
    if (typeof window === "undefined" || !focused) return null;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw < 768;
    const padX = isMobile ? 12 : 56;
    const padY = isMobile ? 80 : 80; // leave room for chrome/labels
    const maxW = vw - padX * 2;
    const maxH = vh - padY * 2;

    let ratio = realRatio;
    if (!ratio) {
      const [rw, rh] = focused.item.ratio.split("/").map(Number);
      ratio = rw / rh;
    }

    // Fit-contain inside the available viewport box — no crop, no stretch.
    let w = maxW;
    let h = w / ratio;
    if (h > maxH) {
      h = maxH;
      w = h * ratio;
    }
    return {
      width: w,
      height: h,
      top: (vh - h) / 2,
      left: (vw - w) / 2,
    };
  }, [focused, realRatio]);

  return (
    <AnimatePresence>
      {focused && target && (
        <>
          {/* backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[80] bg-background/70 pointer-events-none"
            style={{ backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)" }}
          />

          {/* expanded card */}
          <motion.div
            key={`focus-${focused.item.id}`}
            onClick={(e) => e.stopPropagation()}
            initial={{
              top: focused.rect.top,
              left: focused.rect.left,
              width: focused.rect.width,
              height: focused.rect.height,
              opacity: 0.95,
            }}
            animate={{
              top: target.top,
              left: target.left,
              width: target.width,
              height: target.height,
              opacity: 1,
            }}
            exit={{
              top: focused.rect.top,
              left: focused.rect.left,
              width: focused.rect.width,
              height: focused.rect.height,
              opacity: 0,
            }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="fixed z-[90] overflow-hidden rounded-2xl bg-secondary card-glow"
            data-focus-card
          >
            <SmartVideo
              src={focused.item.src}
              className="h-full w-full object-contain bg-black"
              interactiveAudio
              autoAudio
              hideAudioBadge
              onMeta={(w, h) => setRealRatio(w / h)}
            />
            <div className="absolute inset-0 pointer-events-none [background:linear-gradient(180deg,transparent_55%,rgba(0,0,0,0.75)_100%)]" />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <span className="glass rounded-full px-3 py-1 font-mono text-[9px] tracking-[0.3em] uppercase text-foreground/85">
                {focused.item.category}
              </span>
              <button
                onClick={onClose}
                className="pointer-events-auto glass-strong rounded-full h-9 w-9 flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-colors"
                aria-label="Close"
                data-cursor-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 flex items-end justify-between gap-4 pointer-events-none">
              <div className="min-w-0">
                <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-foreground/65 mb-2 truncate">
                  {focused.item.client} · {focused.item.year}
                </div>
                <h3 className="font-display text-2xl md:text-4xl leading-[1.02] tracking-tight text-foreground truncate">
                  {focused.item.title}
                </h3>
              </div>
              <span className="shrink-0 glass rounded-full px-3 py-1.5 font-mono text-[9px] tracking-[0.3em] uppercase text-foreground/80">
                Scroll to exit
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}