// Motion structure adapted from Open Design Dreamcore Landing (CC-BY-4.0); visual content and palette are Lemon-specific.
import { ArrowRight, LogIn, MonitorPlay } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type RefObject, type WheelEvent as ReactWheelEvent } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { BRAND } from "@/branding";

const loginReturnToProjects = "/login?from=/app/projects";
const portalTargetProgress = 0.72;

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

function lerp(start: number, end: number, progress: number): number {
  return start + (end - start) * progress;
}

function easeInOutCubic(progress: number): number {
  return progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;
}

function useReducedMotion(): boolean {
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setReducedMotion(media.matches);
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  return reducedMotion;
}

function useViewportWidth(): number {
  const [width, setWidth] = useState(() => (typeof window === "undefined" ? 1280 : window.innerWidth));

  useEffect(() => {
    const sync = () => setWidth(window.innerWidth);
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  return width;
}

function useScrollProgress(stageRef: RefObject<HTMLElement | null>, disabled: boolean): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (disabled) return;

    let frame = 0;
    const sync = () => {
      frame = 0;
      const stage = stageRef.current;
      if (!stage) return;
      const max = Math.max(stage.offsetHeight - window.innerHeight, 1);
      const next = clamp((window.scrollY - stage.offsetTop) / max);
      setProgress(next);
    };
    const requestSync = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", requestSync, { passive: true });
    window.addEventListener("resize", requestSync);
    return () => {
      window.removeEventListener("scroll", requestSync);
      window.removeEventListener("resize", requestSync);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [disabled, stageRef]);

  return disabled ? 0 : progress;
}

function useMouseParallax(disabled: boolean): { x: number; y: number } {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (disabled) return;

    let frame = 0;
    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };

    const tick = () => {
      current = {
        x: lerp(current.x, target.x, 0.07),
        y: lerp(current.y, target.y, 0.07),
      };
      setMouse(current);
      frame = window.requestAnimationFrame(tick);
    };

    const handleMove = (event: MouseEvent) => {
      target = {
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (event.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    window.addEventListener("mousemove", handleMove);
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.cancelAnimationFrame(frame);
    };
  }, [disabled]);

  return disabled ? { x: 0, y: 0 } : mouse;
}

type ProductModule = {
  key: string;
  title: string;
  desc: string;
  color: string;
};

function ProductionModuleCard({
  index,
  module,
}: {
  index: number;
  module: ProductModule;
}) {
  return (
    <article
      className="group grid min-h-[150px] w-[232px] shrink-0 snap-start content-between rounded-[18px] border bg-[#071006]/24 p-4 text-left shadow-[0_22px_54px_-34px_rgba(0,0,0,0.9)] backdrop-blur-xl transition hover:-translate-y-1 hover:bg-[#071006]/36 md:min-h-[176px] md:w-[272px] md:p-5"
      style={{
        borderColor: `${module.color}55`,
        boxShadow: `0 22px 54px -34px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.12), 0 0 34px -24px ${module.color}`,
        transitionDelay: `${index * 34}ms`,
      }}
    >
      <span
        className="grid h-8 w-8 place-items-center rounded-full border border-white/24 bg-white/14 font-mono text-[10px] font-bold text-[#f8f6ea] shadow-[0_0_24px_rgba(217,255,69,0.18)] backdrop-blur"
        style={{ boxShadow: `0 0 24px -12px ${module.color}` }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="text-[19px] font-black leading-none tracking-[-0.045em] text-[#f8f6ea] md:text-[24px]">
          {module.title}
        </h3>
        <p className="mt-3 text-[12px] leading-5 text-[#f8f6ea]/68 md:text-[14px] md:leading-6">{module.desc}</p>
      </div>
    </article>
  );
}

export function PublicHomePage() {
  const { t } = useTranslation("marketing");
  const stageRef = useRef<HTMLElement>(null);
  const moduleRailRef = useRef<HTMLDivElement>(null);
  const portalAnimatingRef = useRef(false);
  const portalFrameRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const viewportWidth = useViewportWidth();
  const isMobile = viewportWidth < 768;
  const scrollProgress = useScrollProgress(stageRef, reducedMotion);
  const mouse = useMouseParallax(reducedMotion || isMobile);
  const [heroReady, setHeroReady] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) return;
    const heroTimer = window.setTimeout(() => setHeroReady(true), 180);
    return () => window.clearTimeout(heroTimer);
  }, [reducedMotion]);

  const getPortalTargetTop = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return 0;
    const max = Math.max(stage.offsetHeight - window.innerHeight, 1);
    return Math.round(stage.offsetTop + max * portalTargetProgress);
  }, []);

  const animatePortalTo = useCallback((targetTop: number) => {
    if (portalAnimatingRef.current) return;
    const startTop = window.scrollY;
    const distance = targetTop - startTop;
    const duration = reducedMotion ? 0 : 1180;
    let startedAt: number | null = null;
    portalAnimatingRef.current = true;

    const finish = () => {
      window.scrollTo({
        top: targetTop,
        behavior: "auto",
      });
      portalAnimatingRef.current = false;
      portalFrameRef.current = null;
    };

    if (duration === 0 || Math.abs(distance) < 1) {
      finish();
      return;
    }

    const step = (now: number) => {
      if (startedAt == null) startedAt = now;
      const progress = clamp((now - startedAt) / duration);
      const eased = easeInOutCubic(progress);
      window.scrollTo({
        top: Math.round(startTop + distance * eased),
        behavior: "auto",
      });
      if (progress < 1) {
        portalFrameRef.current = window.requestAnimationFrame(step);
        return;
      }
      finish();
    };

    portalFrameRef.current = window.requestAnimationFrame(step);
  }, [reducedMotion]);

  const enterPortal = useCallback(() => {
    animatePortalTo(getPortalTargetTop());
  }, [animatePortalTo, getPortalTargetTop]);

  const exitPortal = useCallback(() => {
    const stage = stageRef.current;
    animatePortalTo(stage?.offsetTop ?? 0);
  }, [animatePortalTo]);

  const handleModuleRailWheel = useCallback((event: ReactWheelEvent<HTMLDivElement>) => {
    const rail = event.currentTarget;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (Math.abs(delta) < 1) return;
    event.preventDefault();
    event.stopPropagation();
    rail.scrollLeft += delta;
  }, []);

  useEffect(() => {
    return () => {
      if (portalFrameRef.current) window.cancelAnimationFrame(portalFrameRef.current);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const shouldEnterPortal = () => {
      const stage = stageRef.current;
      if (!stage || portalAnimatingRef.current) return false;
      const max = Math.max(stage.offsetHeight - window.innerHeight, 1);
      const progress = (window.scrollY - stage.offsetTop) / max;
      return progress >= -0.02 && progress < 0.18;
    };

    const shouldExitPortal = () => {
      const stage = stageRef.current;
      if (!stage || portalAnimatingRef.current) return false;
      const max = Math.max(stage.offsetHeight - window.innerHeight, 1);
      const progress = (window.scrollY - stage.offsetTop) / max;
      return progress > 0.56 && progress <= 0.86;
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.deltaY > 12 && shouldEnterPortal()) {
        event.preventDefault();
        enterPortal();
        return;
      }
      if (event.deltaY < -12 && shouldExitPortal()) {
        event.preventDefault();
        exitPortal();
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (event: TouchEvent) => {
      const startY = touchStartYRef.current;
      const currentY = event.touches[0]?.clientY;
      if (startY == null || currentY == null) return;
      if (startY - currentY > 28 && shouldEnterPortal()) {
        event.preventDefault();
        touchStartYRef.current = null;
        enterPortal();
        return;
      }
      if (currentY - startY > 28 && shouldExitPortal()) {
        event.preventDefault();
        touchStartYRef.current = null;
        exitPortal();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [enterPortal, exitPortal, reducedMotion]);

  const productModules: ProductModule[] = useMemo(
    () => [
      { key: "story", title: t("public_home.modules.story.title"), desc: t("public_home.modules.story.desc"), color: "#f2f7cb" },
      { key: "script", title: t("public_home.modules.script.title"), desc: t("public_home.modules.script.desc"), color: "#dff4bd" },
      { key: "storyboard", title: t("public_home.modules.storyboard.title"), desc: t("public_home.modules.storyboard.desc"), color: "#d9f0ef" },
      { key: "character", title: t("public_home.modules.character.title"), desc: t("public_home.modules.character.desc"), color: "#e6e2ff" },
      { key: "scene", title: t("public_home.modules.scene.title"), desc: t("public_home.modules.scene.desc"), color: "#f5e6bd" },
      { key: "prop", title: t("public_home.modules.prop.title"), desc: t("public_home.modules.prop.desc"), color: "#e4f6cf" },
      { key: "video", title: t("public_home.modules.video.title"), desc: t("public_home.modules.video.desc"), color: "#d7f3c0" },
      { key: "review", title: t("public_home.modules.review.title"), desc: t("public_home.modules.review.desc"), color: "#f0e7cc" },
      { key: "export", title: t("public_home.modules.export.title"), desc: t("public_home.modules.export.desc"), color: "#d8ead4" },
    ],
    [t],
  );

  const sceneOneOpacity = reducedMotion ? 1 : clamp(1 - (scrollProgress - 0.44) / 0.2);
  const sceneTwoOpacity = reducedMotion ? 1 : clamp((scrollProgress - 0.2) / 0.42);
  const workflowContentOpacity = reducedMotion ? 1 : clamp((scrollProgress - 0.6) / 0.12);
  const parallaxX = mouse.x * 10;
  const parallaxY = mouse.y * 7;
  const heroPush = clamp(scrollProgress / 0.62);
  const portalDepth = reducedMotion ? 1 : clamp((scrollProgress - 0.16) / 0.5);

  return (
    <main
      data-testid="public-home-page"
      data-motion="dreamcore-inspired"
      className="min-h-screen overflow-x-clip bg-[#071006] text-[#14150c]"
      style={{ colorScheme: "light" }}
    >
      <section ref={stageRef} data-testid="public-home-scroll-stage" className="relative h-[480vh]">
        <div
          data-testid="public-home-sticky-viewport"
          className="sticky top-0 h-screen overflow-hidden bg-[#071006]"
        >
          <div
            data-testid="public-home-hero-scene"
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/lemon-grove-gate-hero.png')",
              transform: `translate3d(${parallaxX * -0.35}px, ${parallaxY * -0.25}px, 0) scale(${lerp(1.02, 2.28, heroPush)})`,
              transformOrigin: "68% 50%",
              opacity: sceneOneOpacity,
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0 z-[12] bg-[radial-gradient(circle_at_68%_50%,rgba(255,248,178,0.82),rgba(217,255,69,0.24)_10%,rgba(21,28,10,0.10)_24%,transparent_48%)]"
            style={{
              opacity: reducedMotion ? 0.18 : clamp((scrollProgress - 0.08) / 0.28) * clamp(1 - (scrollProgress - 0.62) / 0.14),
              transform: `scale(${lerp(0.48, 2.7, heroPush)})`,
              transformOrigin: "68% 50%",
            }}
          />
          <div
            aria-hidden
            data-testid="public-home-rain-layer"
            className="pointer-events-none absolute inset-0 z-[18] opacity-28 mix-blend-screen motion-safe:animate-[lemon-rain_9s_ease-in-out_infinite_alternate] motion-reduce:opacity-12"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 8px 12px at 18px 22px, rgba(255,255,255,0.82) 0 9%, rgba(213,231,218,0.38) 20%, rgba(2,7,3,0.36) 48%, transparent 62%), radial-gradient(ellipse 5px 8px at 68px 72px, rgba(255,255,255,0.66) 0 12%, rgba(220,236,228,0.30) 28%, rgba(2,7,3,0.28) 54%, transparent 68%), radial-gradient(circle at 116px 38px, rgba(255,255,255,0.58) 0 2px, rgba(5,10,8,0.22) 3px, transparent 5px), linear-gradient(180deg, transparent 0 42%, rgba(220,238,225,0.16) 45%, rgba(2,7,3,0.18) 52%, transparent 62%)",
              backgroundSize: "190px 220px, 150px 180px, 96px 130px, 240px 260px",
              filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.35))",
            }}
          />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(217,255,69,0.06),transparent_18%),linear-gradient(90deg,rgba(2,7,3,0.72)_0%,rgba(2,7,3,0.28)_28%,rgba(2,7,3,0.08)_50%,rgba(2,7,3,0.42)_100%),linear-gradient(180deg,rgba(2,7,3,0.18)_0%,rgba(2,7,3,0.02)_38%,rgba(2,7,3,0.78)_100%)]" />
          <div
            aria-hidden
            className="absolute inset-0 opacity-25 mix-blend-soft-light"
            style={{
              backgroundImage:
                "linear-gradient(rgba(248, 246, 234, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(248, 246, 234, 0.1) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              transform: `translate3d(${parallaxX * -0.5}px, ${parallaxY * -0.4}px, 0)`,
            }}
          />

          <header className="absolute left-0 right-0 top-0 z-50 mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 text-white sm:px-8 lg:px-10">
            <Link href="/" className="inline-flex items-center gap-2 rounded-md focus-ring">
              <img src={BRAND.logoSrc} alt="" className="h-8 w-8" />
              <span className="text-[18px] font-black tracking-[-0.03em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                {BRAND.name}
              </span>
            </Link>

            <nav
              aria-label="Lemon public navigation"
              className="hidden items-center gap-6 text-[13px] font-semibold md:flex"
            >
              <a href="#product" className="rounded px-1 py-1 text-white/78 transition hover:text-white focus-ring">
                {t("public_home.nav.product")}
              </a>
              <a href="#workflow" className="rounded px-1 py-1 text-white/78 transition hover:text-white focus-ring">
                {t("public_home.nav.workflow")}
              </a>
              <a href="#showcase" className="rounded px-1 py-1 text-white/78 transition hover:text-white focus-ring">
                {t("public_home.nav.showcase")}
              </a>
              <a href="#pricing" className="rounded px-1 py-1 text-white/78 transition hover:text-white focus-ring">
                {t("public_home.nav.pricing")}
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="hidden rounded-full px-4 py-2 text-[13px] font-semibold text-white/88 transition hover:bg-white/12 focus-ring sm:inline-flex"
              >
                {t("public_home.nav.login")}
              </Link>
              <button
                type="button"
                data-testid="public-home-nav-start"
                onClick={enterPortal}
                className="inline-flex items-center gap-2 rounded-full bg-[#15170b]/86 px-4 py-2 text-[13px] font-bold text-[#f8f6ea] shadow-[0_14px_28px_-18px_#15170b] backdrop-blur transition hover:-translate-y-0.5 hover:bg-[#24300e] focus-ring"
              >
                {t("public_home.nav.start")}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </button>
            </div>
          </header>

          <section
            id="product"
            className="absolute inset-0 z-20 mx-auto flex max-w-7xl items-end px-5 pb-[7vh] pt-24 sm:px-8 lg:px-10"
            style={{
              opacity: sceneOneOpacity,
              transform: `translateY(${lerp(12, -34, clamp(scrollProgress / 0.32))}px)`,
              pointerEvents: sceneOneOpacity > 0.2 ? "auto" : "none",
            }}
          >
            <div
              className="relative z-20 grid w-full items-end gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(280px,0.34fr)]"
              style={{
                opacity: heroReady ? 1 : 0,
                transform: `translateY(${heroReady ? 0 : 28}px)`,
                transition: reducedMotion ? "none" : "opacity 900ms ease, transform 900ms ease",
              }}
            >
              <div data-testid="public-home-hero-copy" className="max-w-md text-white">
                <p className="mb-4 inline-flex rounded-full border border-white/14 bg-black/14 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d9ff45]/90 shadow-sm backdrop-blur">
                  {t("public_home.eyebrow")}
                </p>
                <h1
                  data-testid="public-home-title"
                  className="max-w-[11ch] text-[clamp(2.05rem,4.2vw,4.45rem)] font-normal leading-[1.04] tracking-[0.015em] text-white/88 drop-shadow-[0_8px_28px_rgba(0,0,0,0.62)]"
                  style={{ fontFamily: '"STKaiti", "Kaiti SC", "KaiTi", "Songti SC", cursive' }}
                >
                  {t("public_home.title")}
                </h1>
                <p className="mt-5 max-w-sm text-[14px] leading-7 text-white/70 drop-shadow-[0_3px_14px_rgba(0,0,0,0.62)] sm:text-[16px]">
                  {t("public_home.subtitle")}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    data-testid="public-home-hero-start"
                    onClick={enterPortal}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d9ff45]/92 px-5 py-2.5 text-[14px] font-bold text-[#111307] shadow-[0_18px_34px_-18px_rgba(0,0,0,0.7)] transition hover:-translate-y-0.5 hover:bg-[#cfff2f] focus-ring"
                  >
                    {t("public_home.primary_cta")}
                    <ArrowRight aria-hidden className="h-4 w-4" />
                  </button>
                  <Link
                    href="/app/projects"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/24 bg-white/10 px-5 py-2.5 text-[14px] font-semibold text-white/86 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/18 focus-ring"
                  >
                    <LogIn aria-hidden className="h-4 w-4" />
                    {t("public_home.secondary_cta")}
                  </Link>
                </div>
              </div>

            </div>
          </section>

          <div
            aria-hidden
            data-testid="public-home-gate-focus"
            className="absolute left-[68%] top-[50%] z-10 h-[34vh] w-[24vw] min-w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d9ff45]/18 bg-[#d9ff45]/8 blur-2xl"
            style={{
              opacity: sceneOneOpacity,
              transform: `translate(-50%, -50%) scale(${lerp(0.86, 1.8, heroPush)})`,
            }}
          />

          <section
            id="workflow"
            className="absolute inset-0 z-40 flex flex-col justify-end overflow-hidden px-5 pb-[5vh] pt-[10vh] text-center sm:px-8 lg:px-10"
            style={{ opacity: sceneTwoOpacity, pointerEvents: sceneTwoOpacity > 0.2 ? "auto" : "none" }}
          >
            <div
              aria-hidden
              data-testid="public-home-workflow-scene"
              className="pointer-events-none absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/lemon-grove-workflow-bg.png')",
                opacity: sceneTwoOpacity,
                filter: "saturate(1.22) contrast(1.08) brightness(0.92)",
                transform: `translate3d(${lerp(42, 0, portalDepth)}px, ${lerp(8, 0, portalDepth)}px, 0) scale(${lerp(1.46, 1.02, portalDepth)})`,
                transformOrigin: "68% 50%",
              }}
            />
            <div
              aria-hidden
              data-testid="public-home-workflow-veil"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_30%,rgba(255,248,178,0.08),transparent_30%),linear-gradient(180deg,rgba(4,10,3,0.06)_0%,rgba(4,10,3,0.12)_48%,rgba(4,10,3,0.58)_100%)]"
            />
            <div
              data-testid="public-home-workflow-heading"
              className="relative z-10 mx-auto mb-auto mt-[4vh] max-w-3xl"
              style={{
                opacity: workflowContentOpacity,
                transform: `translateY(${lerp(22, 0, workflowContentOpacity)}px)`,
              }}
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#d9ff45]/78">
                {t("public_home.modules.eyebrow")}
              </p>
              <h2 className="mt-3 text-[clamp(2rem,5vw,3.9rem)] font-black leading-[0.95] tracking-[-0.065em] text-[#f8f6ea] drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)]">
                {t("public_home.modules.title")}
              </h2>
            </div>

            <div
              ref={moduleRailRef}
              data-testid="public-home-module-rail"
              className="relative z-10 mx-auto flex w-full max-w-7xl snap-x gap-3 overflow-x-auto overscroll-x-contain px-[max(1rem,calc((100vw-80rem)/2))] pb-3 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              aria-label={t("public_home.modules.title")}
              onWheel={handleModuleRailWheel}
              style={{
                opacity: workflowContentOpacity,
                transform: `translateY(${lerp(38, 0, workflowContentOpacity)}px)`,
              }}
            >
              {productModules.map((module, index) => (
                <ProductionModuleCard
                  key={module.key}
                  index={index}
                  module={module}
                />
              ))}
            </div>

            <div
              className="relative z-10 mx-auto mt-5 flex flex-col gap-3 sm:flex-row"
              style={{ opacity: workflowContentOpacity }}
            >
              <Link
                href={loginReturnToProjects}
                data-testid="public-home-workflow-start"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#15170b] px-6 py-3 text-[15px] font-black text-[#f8f6ea] shadow-[0_16px_32px_-20px_#111307] transition hover:-translate-y-0.5 hover:bg-[#24300e] focus-ring"
              >
                {t("public_home.primary_cta")}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              <Link
                href="/app/projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#cfcbb4] bg-white/70 px-6 py-3 text-[15px] font-bold text-[#202211] transition hover:-translate-y-0.5 hover:bg-white focus-ring"
              >
                <MonitorPlay aria-hidden className="h-4 w-4" />
                {t("public_home.secondary_cta")}
              </Link>
            </div>
          </section>

        </div>
      </section>
    </main>
  );
}
