import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { useAutoFocus } from "@/hooks/useAutoFocus";
import { errMsg, voidPromise } from "@/utils/async";
import { useLocation, useSearch } from "wouter";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/stores/auth-store";
import { safeReturnPath } from "@/utils/safe-url";
import { BRAND } from "@/branding";
import type { LoginResponse, ErrorResponse } from "@/api";
import { FieldLabel } from "@/components/ui/FieldLabel";
import {
  ACCENT_BTN_CLS,
  ACCENT_BUTTON_STYLE,
  CARD_STYLE,
  INPUT_CLS,
  ambientGlowStyle,
  posterGridStyle,
} from "@/components/ui/darkroom-tokens";

const POSTER_GRID_STYLE = posterGridStyle({ size: 44, maskShape: "60% 60% at 50% 35%", opacity: 0.05 });
const AMBIENT_GLOW_STYLE = ambientGlowStyle();
const LOGIN_BACKGROUND_STYLE = {
  backgroundImage: "url('/lemon-login-bg.png')",
};

export function LoginPage() {
  const { t, i18n } = useTranslation(["common", "auth"]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [, setLocation] = useLocation();
  const search = useSearch();
  const login = useAuthStore((s) => s.login);
  const usernameRef = useAutoFocus<HTMLInputElement>();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const body = new URLSearchParams({
        username,
        password,
        grant_type: "password",
      });
      const resp = await fetch("/api/v1/auth/token", {
        method: "POST",
        headers: {
          "Accept-Language": i18n.language || "zh",
        },
        body,
      });

      if (!resp.ok) {
        const data = await resp.json().catch(() => ({})) as Partial<ErrorResponse>;
        const detail = data.detail;
        throw new Error(typeof detail === "string" ? detail : t("auth:login_failed"));
      }

      const data = await resp.json() as LoginResponse;
      login(data.access_token, username);
      // 登录成功后回跳到进入登录页前的原始地址（由 AuthGuard / 401 拦截以 ?from 传入），
      // 经 safeReturnPath 校验为站内安全路径；非法或缺失时回退到项目列表。
      const returnTo = safeReturnPath(new URLSearchParams(search).get("from")) ?? "/app/projects";
      setLocation(returnTo);
    } catch (err) {
      setError(errMsg(err, t("auth:login_failed")));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      data-testid="login-page"
      className="relative min-h-screen overflow-hidden bg-bg px-4 py-6 text-text sm:px-8 lg:px-12"
    >
      <div
        aria-hidden
        data-testid="login-background-image"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-90"
        style={LOGIN_BACKGROUND_STYLE}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,oklch(0.12_0.038_126_/_0.60),oklch(0.99_0.018_108_/_0.22)_52%,oklch(0.99_0.030_112_/_0.64))]" />
      <div
        aria-hidden
        data-testid="login-ambient-glow"
        className="pointer-events-none absolute inset-0"
        style={AMBIENT_GLOW_STYLE}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0" style={POSTER_GRID_STYLE} />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-3rem)] w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section
          data-testid="login-brand-panel"
          className="relative overflow-hidden rounded-[28px] border border-hairline-soft bg-[linear-gradient(135deg,oklch(0.96_0.07_110_/_0.13),oklch(0.20_0.050_126_/_0.82)_45%,oklch(0.12_0.032_130_/_0.92))] p-7 shadow-[0_28px_80px_-48px_oklch(0_0_0_/_0.9)] sm:p-10 lg:min-h-[620px]"
        >
          <div aria-hidden className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-accent/22 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-accent-soft blur-3xl" />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,oklch(0.96_0.13_108_/_0.22),transparent_30%),linear-gradient(120deg,transparent,oklch(1_0_0_/_0.08),transparent)]" />

          <div className="relative flex min-h-[500px] flex-col justify-between lg:min-h-[540px]">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-[13px] font-bold text-text shadow-[inset_0_1px_0_oklch(1_0_0_/_0.10)] backdrop-blur">
                <img src={BRAND.logoSrc} alt={BRAND.name} className="h-8 w-8" />
                <span>{BRAND.name}</span>
              </div>

              <p className="mt-10 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent-2/80">
                {t("auth:brand_eyebrow")}
              </p>
              <h1 className="mt-4 max-w-xl text-[clamp(2.5rem,6vw,5.25rem)] font-black leading-[0.95] tracking-[-0.075em] text-text">
                {t("auth:brand_title")}
              </h1>
              <p className="mt-6 max-w-md text-[15px] leading-7 text-text-2 sm:text-[17px] sm:leading-8">
                {t("auth:brand_subtitle")}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {["Script", "Frames", "Assets", "Video"].map((label) => (
                <div
                  key={label}
                  className="rounded-[16px] border border-white/10 bg-white/8 px-4 py-4 text-left shadow-[inset_0_1px_0_oklch(1_0_0_/_0.08)] backdrop-blur"
                >
                  <div className="h-1.5 w-8 rounded-full bg-accent" />
                  <div className="mt-4 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-text-3">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex justify-center lg:justify-end">
          <div
            data-testid="login-auth-card"
            className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-hairline p-8 shadow-[0_28px_80px_-42px_oklch(0_0_0_/_0.88)] sm:p-10"
            style={CARD_STYLE}
          >
            <div aria-hidden className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-accent-soft),transparent)]" />
            <div className="mb-8">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent-2/76">
                system · login
              </div>
              <h2 className="mt-3 text-[32px] font-black tracking-[-0.055em] text-text">
                {t("auth:login_title")}
              </h2>
              <p className="mt-2 text-[14px] leading-6 text-text-3">{t("auth:login_subtitle")}</p>
            </div>

            <form onSubmit={voidPromise(handleSubmit)} className="space-y-4">
              <div>
                <FieldLabel htmlFor="login-username" required>
                  {t("auth:username")}
                </FieldLabel>
                <input
                  id="login-username"
                  type="text"
                  autoComplete="username"
                  spellCheck={false}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={INPUT_CLS}
                  ref={usernameRef}
                  required
                />
              </div>

              <div>
                <FieldLabel htmlFor="login-password" required>
                  {t("auth:password")}
                </FieldLabel>
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={INPUT_CLS}
                  required
                />
              </div>

              {error && (
                <p role="alert" aria-live="polite" className="text-sm text-warm-bright">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`${ACCENT_BTN_CLS} mt-2 w-full justify-center py-3 text-[14px]`}
                style={ACCENT_BUTTON_STYLE}
              >
                {loading && <Loader2 aria-hidden className="h-4 w-4 motion-safe:animate-spin" />}
                {loading ? t("auth:logging_in") : t("auth:login")}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
