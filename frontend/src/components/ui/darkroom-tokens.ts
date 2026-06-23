import type { CSSProperties } from "react";

export const ACCENT_BUTTON_STYLE: CSSProperties = {
  color: "oklch(0.98 0 0)",
  background: "oklch(0.12 0 0)",
  boxShadow:
    "inset 0 1px 0 oklch(1 0 0 / 0.12), 0 14px 30px -24px oklch(0 0 0 / 0.42)",
};

export const CARD_STYLE: CSSProperties = {
  background: "oklch(1 0 0 / 0.92)",
  borderColor: "var(--color-hairline)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  boxShadow:
    "0 18px 45px -34px oklch(0 0 0 / 0.20), inset 0 1px 0 oklch(1 0 0 / 0.72)",
};

export const LEMON_GLASS_STYLE: CSSProperties = {
  background: "oklch(1 0 0 / 0.86)",
  borderColor: "var(--color-hairline)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow:
    "0 16px 40px -34px oklch(0 0 0 / 0.18), inset 0 1px 0 oklch(1 0 0 / 0.70)",
};

export const LEMON_GLASS_STRONG_STYLE: CSSProperties = {
  background: "oklch(1 0 0 / 0.94)",
  borderColor: "var(--color-hairline)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  boxShadow:
    "0 20px 52px -38px oklch(0 0 0 / 0.22), inset 0 1px 0 oklch(1 0 0 / 0.75)",
};

export const INPUT_CLS =
  "w-full rounded-[8px] border border-hairline bg-white px-3 py-2.5 text-[13px] text-text placeholder:text-text-4 shadow-[inset_0_1px_0_oklch(1_0_0_/_0.65)] transition-colors hover:border-hairline-strong focus:border-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50";

const GHOST_BTN_BASE_CLS =
  "inline-flex items-center rounded-[8px] border border-hairline bg-white text-text-2 shadow-[inset_0_1px_0_oklch(1_0_0_/_0.65)] transition-colors hover:border-hairline-strong hover:bg-[oklch(0.975_0.004_95)] hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50";

export const GHOST_BTN_CLS = `${GHOST_BTN_BASE_CLS} gap-1.5 px-3 py-1.5 text-[12px]`;

export const GHOST_BTN_LG_CLS = `${GHOST_BTN_BASE_CLS} gap-2 px-3.5 py-2 text-[12.5px]`;

export const DROPDOWN_PANEL_STYLE: CSSProperties = {
  background: "oklch(1 0 0 / 0.96)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  boxShadow: "0 18px 45px -30px oklch(0 0 0 / 0.24)",
};

const ACCENT_BTN_BASE_CLS =
  "inline-flex items-center rounded-[8px] font-semibold transition-transform motion-safe:hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0";

export const ACCENT_BTN_CLS = `${ACCENT_BTN_BASE_CLS} gap-2 px-4 py-2 text-[12.5px]`;

export const ACCENT_BTN_SM_CLS = `${ACCENT_BTN_BASE_CLS} gap-1.5 px-3 py-1.5 text-[12px]`;

export const ICON_BTN_CLS =
  "rounded-[5px] p-1 text-text-4 transition-colors enabled:hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40";

export const ICON_BTN_FILLED_CLS =
  "rounded-[6px] p-1.5 text-text-3 transition-colors enabled:hover:bg-bg-grad-a enabled:hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40";

const RADIO_CARD_BASE_CLS =
  "relative flex-1 cursor-pointer rounded-[8px] border px-3.5 py-2.5 text-center text-[12.5px] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent";

export function radioCardClass(selected: boolean): string {
  return selected
    ? `${RADIO_CARD_BASE_CLS} border-accent/45 bg-accent-dim text-text shadow-[inset_0_1px_0_oklch(1_0_0_/_0.05),0_0_22px_-10px_var(--color-accent-glow)]`
    : `${RADIO_CARD_BASE_CLS} border-hairline-soft bg-bg-grad-a/40 text-text-2 hover:border-hairline hover:text-text`;
}

interface PosterGridOptions {
  size?: number;
  maskShape?: string;
  opacity?: number;
}

export function posterGridStyle(opts?: PosterGridOptions): CSSProperties {
  const size = opts?.size ?? 40;
  const mask = `radial-gradient(${opts?.maskShape ?? "70% 70% at 50% 50%"}, black, transparent)`;
  const style: CSSProperties = {
    backgroundImage:
      "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
    backgroundSize: `${size}px ${size}px`,
    maskImage: mask,
    WebkitMaskImage: mask,
  };
  if (opts?.opacity !== undefined) style.opacity = opts.opacity;
  return style;
}

interface AmbientGlowOptions {
  at?: string;
  intensity?: number;
}

export function ambientGlowStyle(opts?: AmbientGlowOptions): CSSProperties {
  const at = opts?.at ?? "50% 0%";
  const alpha = opts?.intensity ?? 0.16;
  return {
    background: `radial-gradient(circle at ${at}, oklch(0.90 0.19 113 / ${alpha}), transparent 60%)`,
  };
}
