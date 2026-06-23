import type { CSSProperties } from "react";

export const ACCENT_BUTTON_STYLE: CSSProperties = {
  color: "oklch(0.12 0.025 125)",
  background: "linear-gradient(180deg, var(--color-accent-2), var(--color-accent))",
  boxShadow:
    "inset 0 1px 0 oklch(1 0 0 / 0.38), 0 0 0 1px oklch(0.74 0.16 113 / 0.42), 0 10px 26px -14px var(--color-accent-glow)",
};

export const CARD_STYLE: CSSProperties = {
  background:
    "linear-gradient(180deg, oklch(1 0 0 / 0.58), oklch(0.96 0.055 108 / 0.44))",
  borderColor: "var(--color-hairline)",
  backdropFilter: "blur(22px) saturate(1.35)",
  WebkitBackdropFilter: "blur(22px) saturate(1.35)",
  boxShadow:
    "inset 0 1px 0 oklch(1 0 0 / 0.55), 0 24px 70px -44px oklch(0.42 0.07 120 / 0.45)",
};

export const LEMON_GLASS_STYLE: CSSProperties = {
  background:
    "linear-gradient(180deg, oklch(1 0 0 / 0.46), oklch(0.96 0.060 108 / 0.34))",
  borderColor: "var(--color-hairline)",
  backdropFilter: "blur(20px) saturate(1.28)",
  WebkitBackdropFilter: "blur(20px) saturate(1.28)",
  boxShadow:
    "inset 0 1px 0 oklch(1 0 0 / 0.42), 0 22px 60px -42px oklch(0.40 0.08 120 / 0.42)",
};

export const LEMON_GLASS_STRONG_STYLE: CSSProperties = {
  background:
    "linear-gradient(180deg, oklch(1 0 0 / 0.68), oklch(0.96 0.062 108 / 0.52))",
  borderColor: "var(--color-hairline-strong)",
  backdropFilter: "blur(26px) saturate(1.42)",
  WebkitBackdropFilter: "blur(26px) saturate(1.42)",
  boxShadow:
    "inset 0 1px 0 oklch(1 0 0 / 0.62), 0 26px 80px -48px oklch(0.38 0.08 120 / 0.48)",
};

export const INPUT_CLS =
  "w-full rounded-[8px] border border-hairline bg-white/45 px-3 py-2.5 text-[13px] text-text placeholder:text-text-4 shadow-[inset_0_1px_0_oklch(1_0_0_/_0.38)] backdrop-blur transition-colors hover:border-hairline-strong focus:border-accent/60 focus:bg-white/62 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50";

const GHOST_BTN_BASE_CLS =
  "inline-flex items-center rounded-[8px] border border-hairline bg-white/38 text-text-2 shadow-[inset_0_1px_0_oklch(1_0_0_/_0.32)] backdrop-blur transition-colors hover:border-hairline-strong hover:bg-white/58 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50";

export const GHOST_BTN_CLS = `${GHOST_BTN_BASE_CLS} gap-1.5 px-3 py-1.5 text-[12px]`;

export const GHOST_BTN_LG_CLS = `${GHOST_BTN_BASE_CLS} gap-2 px-3.5 py-2 text-[12.5px]`;

export const DROPDOWN_PANEL_STYLE: CSSProperties = {
  background:
    "linear-gradient(180deg, oklch(1 0 0 / 0.84), oklch(0.95 0.055 108 / 0.76))",
  backdropFilter: "blur(18px) saturate(1.3)",
  WebkitBackdropFilter: "blur(18px) saturate(1.3)",
  boxShadow: "0 18px 45px -30px oklch(0.34 0.06 120 / 0.5)",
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
