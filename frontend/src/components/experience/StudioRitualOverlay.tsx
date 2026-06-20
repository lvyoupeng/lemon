import { useEffect, type CSSProperties } from "react";
import { Clapperboard, FastForward, MonitorPlay } from "lucide-react";
import { BRAND } from "@/branding";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export type StudioRitualVariant = "login-entry" | "lobby-opening";

interface StudioRitualOverlayProps {
  variant: StudioRitualVariant;
  onComplete: () => void;
  className?: string;
  mode?: "auto" | "manual";
  actionLabel?: string;
}

const TEST_DURATION_MS = 320;

const COPY: Record<
  StudioRitualVariant,
  { eyebrow: string; title: string; subtitle: string; cue: string }
> = {
  "login-entry": {
    eyebrow: "STUDIO GATE",
    title: "故事进入制片棚",
    subtitle: "开场影像会停在这里。确认准备好后，再进入账号登录和项目工作台。",
    cue: "waiting for director",
  },
  "lobby-opening": {
    eyebrow: "PROJECT HALL",
    title: "All productions on deck",
    subtitle: "Project cards are moving through the lens wall into the editing bay.",
    cue: "lobby scan",
  },
};

function durationFor(variant: StudioRitualVariant, prefersReducedMotion: boolean): number {
  if (import.meta.env.MODE === "test") return TEST_DURATION_MS;
  if (prefersReducedMotion) return 180;
  return variant === "login-entry" ? 1800 : 1250;
}

export function StudioRitualOverlay({
  variant,
  onComplete,
  className = "",
  mode = "auto",
  actionLabel = mode === "manual" ? "开始创作" : "Skip",
}: StudioRitualOverlayProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const copy = COPY[variant];
  const durationMs = durationFor(variant, prefersReducedMotion);
  const style = { "--ritual-duration": `${durationMs}ms` } as CSSProperties;

  useEffect(() => {
    if (mode === "manual") return;
    const timer = window.setTimeout(onComplete, durationMs);
    return () => window.clearTimeout(timer);
  }, [durationMs, mode, onComplete]);

  return (
    <div
      data-testid="studio-ritual-overlay"
      data-variant={variant}
      data-reduced-motion={prefersReducedMotion ? "true" : "false"}
      data-mode={mode}
      className={`studio-ritual-overlay studio-ritual-overlay--${mode} ${className}`}
      style={style}
      role="status"
      aria-live="polite"
      aria-label={copy.title}
    >
      <div aria-hidden className="studio-ritual-grid" />
      <div aria-hidden className="studio-ritual-curtain studio-ritual-curtain-left" />
      <div aria-hidden className="studio-ritual-curtain studio-ritual-curtain-right" />

      <div className="studio-ritual-stage">
        <div aria-hidden className="studio-ritual-portal">
          <div className="studio-ritual-lens studio-ritual-lens-outer" />
          <div className="studio-ritual-lens studio-ritual-lens-inner" />
          <MonitorPlay className="studio-ritual-monitor" />
        </div>

        <div className="studio-ritual-copy">
          <div className="studio-ritual-brand">
            <img src="/android-chrome-192x192.png" alt="" aria-hidden />
            <span>{BRAND.name}</span>
          </div>
          <p className="studio-ritual-eyebrow">{copy.eyebrow}</p>
          <h2>{copy.title}</h2>
          <p className="studio-ritual-subtitle">{copy.subtitle}</p>
          <div className="studio-ritual-cue">
            <Clapperboard aria-hidden />
            <span>{copy.cue}</span>
          </div>
        </div>

        <div aria-hidden className="studio-ritual-card-stack">
          <span />
          <span />
          <span />
        </div>
      </div>

      <button type="button" className="studio-ritual-skip" onClick={onComplete}>
        <FastForward aria-hidden />
        <span>{actionLabel}</span>
      </button>
    </div>
  );
}
