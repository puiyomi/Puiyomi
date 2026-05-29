import { useEffect, useRef } from "react";

/**
 * Extremely subtle premium UI sound effects.
 * Generated via WebAudio (no asset dependencies) — soft sine taps and warm hovers.
 * Stays silent until the user interacts at least once (autoplay-safe).
 */
export function SoundFx() {
  const ctxRef = useRef<AudioContext | null>(null);
  const lastHoverRef = useRef(0);
  const enabledRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem("puiyomi_sound");
    enabledRef.current = stored !== "off"; // default on, user can mute via window event

    const ensureCtx = () => {
      if (!ctxRef.current) {
        const AC =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AC) return null;
        ctxRef.current = new AC();
      }
      if (ctxRef.current.state === "suspended") void ctxRef.current.resume();
      return ctxRef.current;
    };

    const tone = (freq: number, dur: number, vol: number, type: OscillatorType = "sine") => {
      if (!enabledRef.current) return;
      const ctx = ensureCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 4200;
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur + 0.02);
    };

    const onPointerDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      if (t.closest("a, button, [role='button']")) {
        tone(720, 0.12, 0.04, "sine");
        setTimeout(() => tone(960, 0.18, 0.03, "sine"), 35);
      }
    };
    const onPointerOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      if (!t.closest("a, button, [role='button'], [data-cursor='media']")) return;
      const now = performance.now();
      if (now - lastHoverRef.current < 90) return;
      lastHoverRef.current = now;
      tone(1200, 0.06, 0.014, "sine");
    };
    const onToggle = (e: Event) => {
      const ce = e as CustomEvent<{ on: boolean }>;
      enabledRef.current = ce.detail.on;
      localStorage.setItem("puiyomi_sound", ce.detail.on ? "on" : "off");
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerover", onPointerOver);
    window.addEventListener("puiyomi:sound", onToggle as EventListener);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("puiyomi:sound", onToggle as EventListener);
    };
  }, []);

  return null;
}

export function setSound(on: boolean) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("puiyomi:sound", { detail: { on } }));
}

export function getSoundEnabled() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("puiyomi_sound") !== "off";
}