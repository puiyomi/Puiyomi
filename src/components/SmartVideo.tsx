import { useCallback, useEffect, useRef, useState } from "react";

export function posterFor(src: string): string | undefined {
  const m = src.match(/^\/work\/([^/]+)\/([^/]+)\.mp4$/);
  if (!m) return undefined;
  return `/work/posters/${m[1]}_${m[2]}.jpg`;
}

// ---- global single-audio coordinator ----
type AudioListener = (activeId: string | null) => void;
let activeAudioId: string | null = null;
const listeners = new Set<AudioListener>();
let _idSeq = 0;
const nextId = () => `sv_${++_idSeq}`;

export function setActiveAudio(id: string | null) {
  activeAudioId = id;
  listeners.forEach((l) => l(activeAudioId));
}
export function getActiveAudio() {
  return activeAudioId;
}
function subscribe(l: AudioListener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

type Props = {
  src: string;
  className?: string;
  autoPlayInView?: boolean;
  playing?: boolean;
  poster?: string;
  rootMargin?: string;
  /** Enables click-to-unmute interaction + audio coordination. */
  interactiveAudio?: boolean;
  /** Optional callback for parent UI when this video gains/loses audio. */
  onAudioChange?: (on: boolean) => void;
  /** When true, immediately becomes the active audio source (no click needed). */
  autoAudio?: boolean;
  /** Hide the floating audio badge. */
  hideAudioBadge?: boolean;
  /** Fires once video metadata is parsed with the real intrinsic dimensions. */
  onMeta?: (w: number, h: number) => void;
};

/**
 * Performance-first video element with optional click-to-unmute coordination.
 *  - poster cross-fades to first frame, no black flash
 *  - preload="none" until scrolled near viewport
 *  - autoplay/pause via IntersectionObserver (muted)
 *  - when interactiveAudio: clicking toggles original audio; only one active globally
 *  - scrolling the active video out of view mutes + pauses it (user must re-click)
 */
export function SmartVideo({
  src,
  className = "",
  autoPlayInView = true,
  playing,
  poster,
  rootMargin = "200px",
  interactiveAudio = false,
  onAudioChange,
  autoAudio = false,
  hideAudioBadge = false,
  onMeta,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const idRef = useRef<string>(nextId());
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [hasAudio, setHasAudio] = useState(false);
  const resolvedPoster = poster ?? posterFor(src);

  // auto-activate audio on mount when requested
  useEffect(() => {
    if (!interactiveAudio || !autoAudio) return;
    const el = ref.current;
    if (!el) return;
    setActiveAudio(idRef.current);
    el.muted = false;
    el.volume = 1;
    el.play().catch(() => {});
  }, [interactiveAudio, autoAudio]);

  // proximity (preload trigger)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setNear(e.isIntersecting),
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  // play visibility
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // play / pause
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const shouldPlay = playing ?? (autoPlayInView && inView);
    if (shouldPlay) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [inView, playing, autoPlayInView]);

  // subscribe to global audio coordinator -> mute whenever we lose focus
  useEffect(() => {
    if (!interactiveAudio) return;
    return subscribe((activeId) => {
      const on = activeId === idRef.current;
      setHasAudio(on);
      onAudioChange?.(on);
      const el = ref.current;
      if (el && !on) el.muted = true;
    });
  }, [interactiveAudio, onAudioChange]);

  // if the active audio video leaves the viewport -> mute + pause
  useEffect(() => {
    if (!interactiveAudio || !hasAudio) return;
    if (!inView) {
      const el = ref.current;
      if (el) {
        el.muted = true;
        el.pause();
      }
      setActiveAudio(null);
    }
  }, [inView, hasAudio, interactiveAudio]);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      if (!interactiveAudio) return;
      e.preventDefault();
      const el = ref.current;
      if (!el) return;
      if (hasAudio) {
        el.muted = true;
        setActiveAudio(null);
      } else {
        // become the single active audio source
        setActiveAudio(idRef.current);
        el.muted = false;
        el.volume = 1;
        el.play().catch(() => {});
      }
    },
    [hasAudio, interactiveAudio],
  );

  return (
    <>
      {resolvedPoster && (
        <img
          src={resolvedPoster}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className={`${className} absolute inset-0`}
          style={{
            opacity: loaded ? 0 : 1,
            transition: "opacity 800ms cubic-bezier(0.16,1,0.3,1)",
          }}
        />
      )}
      <video
        ref={ref}
        src={near ? src : undefined}
        poster={resolvedPoster}
        muted
        loop
        playsInline
        preload={near ? "auto" : "none"}
        onLoadedData={() => setLoaded(true)}
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          if (v.videoWidth && v.videoHeight) onMeta?.(v.videoWidth, v.videoHeight);
        }}
        onClick={interactiveAudio ? handleClick : undefined}
        disablePictureInPicture
        disableRemotePlayback
        className={`${className} relative`}
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 800ms cubic-bezier(0.16,1,0.3,1)",
          cursor: interactiveAudio ? "pointer" : undefined,
        }}
      />
      {interactiveAudio && !hideAudioBadge && (
        <AudioBadge on={hasAudio} />
      )}
    </>
  );
}

function AudioBadge({ on }: { on: boolean }) {
  return (
    <div
      className="absolute top-3 right-3 z-10 flex items-center gap-2 rounded-full glass-strong px-2.5 py-1 font-mono text-[9px] tracking-[0.3em] uppercase pointer-events-none transition-opacity duration-500"
      style={{ opacity: on ? 1 : 0.85 }}
    >
      <span className="relative inline-flex h-1.5 w-1.5">
        {on && (
          <span className="absolute inset-0 rounded-full bg-emerald-400/70 animate-ping" />
        )}
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background: on
              ? "var(--color-foreground)"
              : "color-mix(in oklab, var(--color-foreground) 40%, transparent)",
          }}
        />
      </span>
      <span className="text-foreground/90">
        {on ? "Sound on" : "Tap for sound"}
      </span>
    </div>
  );
}