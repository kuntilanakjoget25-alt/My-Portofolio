"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useLocalStorage } from "./use-local-storage";

export type SoundName =
  | "boot"
  | "click"
  | "hover"
  | "transition"
  | "success"
  | "error";

/** Relative volumes per Part 13 AUDIO SYSTEM. Multiplied by master volume. */
const SOUND_CONFIG: Record<SoundName, { src: string; volume: number }> = {
  boot: { src: "/audio/intro.mp3", volume: 0.7 },
  click: { src: "/audio/click.mp3", volume: 0.25 },
  hover: { src: "/audio/hover.mp3", volume: 0.1 },
  transition: { src: "/audio/transition.mp3", volume: 0.2 },
  success: { src: "/audio/success.mp3", volume: 0.18 },
  error: { src: "/audio/eror.mp3", volume: 0.15 },
};

interface AudioContextValue {
  play: (name: SoundName) => void;
  masterVolume: number;
  setMasterVolume: (v: number) => void;
  muted: boolean;
  toggleMute: () => void;
  interactionUnlocked: boolean;
  bootPlayed: boolean;
  markBootPlayed: () => void;
}

const AudioCtx = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [masterVolume, setMasterVolume] = useLocalStorage(
    "revaldios:volume",
    0.6,
  );
  const [muted, setMuted] = useLocalStorage("revaldios:muted", false);
  const [bootPlayed, setBootPlayed] = useLocalStorage(
    "revaldios:boot-played",
    false,
  );
  const [interactionUnlocked, setInteractionUnlocked] = useState(false);

  const buffersRef = useRef<Partial<Record<SoundName, HTMLAudioElement>>>({});
  const lastHoverRef = useRef(0);

  useEffect(() => {
    // Preload only lightweight, frequently used sounds eagerly.
    (["click", "hover", "boot"] as SoundName[]).forEach((name) => {
      const el = new Audio(SOUND_CONFIG[name].src);
      el.preload = "auto";
      buffersRef.current[name] = el;
    });

    const unlock = () => setInteractionUnlocked(true);
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    window.addEventListener("touchstart", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
    };
  }, []);

  const play = useCallback(
    (name: SoundName) => {
      if (muted || !interactionUnlocked) return;
      if (name === "hover") {
        const now = Date.now();
        if (now - lastHoverRef.current < 300) return; // hover cooldown
        lastHoverRef.current = now;
      }
      const config = SOUND_CONFIG[name];
      let el = buffersRef.current[name];
      if (!el) {
        el = new Audio(config.src);
        buffersRef.current[name] = el;
      }
      try {
        const instance = el.cloneNode(true) as HTMLAudioElement;
        instance.volume = Math.min(1, Math.max(0, config.volume * masterVolume));
        void instance.play().catch(() => {});
      } catch {
        // ignore playback errors (unsupported format, etc.)
      }
    },
    [muted, interactionUnlocked, masterVolume],
  );

  const toggleMute = useCallback(() => setMuted((m) => !m), [setMuted]);
  const markBootPlayed = useCallback(() => setBootPlayed(true), [setBootPlayed]);

  const value = useMemo(
    () => ({
      play,
      masterVolume,
      setMasterVolume,
      muted,
      toggleMute,
      interactionUnlocked,
      bootPlayed,
      markBootPlayed,
    }),
    [
      play,
      masterVolume,
      setMasterVolume,
      muted,
      toggleMute,
      interactionUnlocked,
      bootPlayed,
      markBootPlayed,
    ],
  );

  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
}
